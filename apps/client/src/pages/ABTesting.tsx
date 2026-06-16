import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Beaker, Play, CheckCircle2, TrendingUp, Clock, Eye, AlertCircle, RefreshCcw, Lock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';

type ExperimentState = 'setup' | 'running' | 'completed';

type Variant = {
  id: string;
  title: string;
  thumbnail: string;
  views: number;
  ctr: number; // percentage
  watchTime: number; // in seconds
  ctrHistory: number[];
};

export const ABTesting: React.FC = () => {
  const { toast } = useToast();
  const [experimentState, setExperimentState] = useState<ExperimentState>('setup');
  
  const [titleA, setTitleA] = useState('Why Your Content Strategy is Failing in 2026');
  const [titleB, setTitleB] = useState('The 3 Content Rules You Must Break Today');
  
  const [thumbA, setThumbA] = useState('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80');
  const [thumbB, setThumbB] = useState('https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80');

  const [variants, setVariants] = useState<Variant[]>([]);
  const [hoursPassed, setHoursPassed] = useState(0);
  const [winnerId, setWinnerId] = useState<string | null>(null);

  const [historyLog, setHistoryLog] = useState<{hour: number; log: string}[]>([]);

  // Generate the 4 combinations
  const handleStartExperiment = () => {
    if (!titleA || !titleB || !thumbA || !thumbB) {
      toast('Please fill all variant inputs', 'error');
      return;
    }

    const combos: Variant[] = [
      { id: '1', title: titleA, thumbnail: thumbA, views: 0, ctr: 0, watchTime: 0, ctrHistory: [0] },
      { id: '2', title: titleA, thumbnail: thumbB, views: 0, ctr: 0, watchTime: 0, ctrHistory: [0] },
      { id: '3', title: titleB, thumbnail: thumbA, views: 0, ctr: 0, watchTime: 0, ctrHistory: [0] },
      { id: '4', title: titleB, thumbnail: thumbB, views: 0, ctr: 0, watchTime: 0, ctrHistory: [0] },
    ];
    
    setVariants(combos);
    setExperimentState('running');
    setHoursPassed(0);
    setHistoryLog([{ hour: 0, log: 'Experiment started with 4 combinations.' }]);
    toast('A/B Test Launched', 'success');
  };

  useEffect(() => {
    if (experimentState === 'running') {
      const interval = setInterval(() => {
        setHoursPassed(prev => {
          const newHour = prev + 1;
          
          let currentWinner: string | null = null;
          let highestCtr = 0;

          // Simulate new data for each variant
          setVariants(currentVariants => {
            const updated = currentVariants.map(v => {
              // Add random views (100 to 1000 per hour)
              const newViews = v.views + Math.floor(Math.random() * 900) + 100;
              // Random CTR fluctuation, gravitating slightly towards a hidden "true" CTR
              // Variant 3 is secretly the best
              const baseCtr = v.id === '3' ? 8.5 : (v.id === '2' ? 5.2 : 3.8);
              const variance = (Math.random() - 0.5) * 2;
              let newCtr = baseCtr + variance;
              
              // Smooth out CTR over time
              newCtr = (v.ctr * v.views + newCtr * (newViews - v.views)) / newViews;
              if (newCtr < 0) newCtr = 0.5;

              // Watch time
              const newWatchTime = v.watchTime + Math.floor(Math.random() * 60) + 120;

              if (newCtr > highestCtr) {
                highestCtr = newCtr;
                currentWinner = v.id;
              }

              return {
                ...v,
                views: newViews,
                ctr: Number(newCtr.toFixed(2)),
                watchTime: newWatchTime,
                ctrHistory: [...v.ctrHistory, Number(newCtr.toFixed(2))]
              };
            });

            // Lock winner logic (after 6 hours and significant margin)
            if (newHour >= 6) {
              const sorted = [...updated].sort((a, b) => b.ctr - a.ctr);
              if (sorted[0].ctr - sorted[1].ctr > 1.5) {
                setExperimentState('completed');
                setWinnerId(sorted[0].id);
                setHistoryLog(logs => [...logs, { hour: newHour, log: `Winner selected automatically! Combination ${sorted[0].id} reached 98% confidence.` }]);
                toast('Winner Locked Automatically', 'success');
                clearInterval(interval);
              }
            } else if (newHour === 3) {
              setHistoryLog(logs => [...logs, { hour: newHour, log: 'Traffic shift algorithm rebalancing allocation based on early signals.' }]);
            }

            return updated;
          });

          return newHour;
        });
      }, 2000); // 1 simulated hour every 2 seconds

      return () => clearInterval(interval);
    }
  }, [experimentState]);

  // SVG Chart helper
  const renderChart = (history: number[], color: string) => {
    if (history.length < 2) return null;
    const maxVal = Math.max(...history, 10);
    const w = 150;
    const h = 40;
    const points = history.map((val, idx) => {
      const x = (idx / (Math.max(history.length - 1, 1))) * w;
      const y = h - (val / maxVal) * h;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg width={w} height={h} className="overflow-visible">
        <polyline fill="none" stroke={color} strokeWidth="2.5" points={points} strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm" />
      </svg>
    );
  };

  return (
    <div className="pb-12 max-w-[1200px] mx-auto min-h-[calc(100vh-80px)]">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center">
            <Beaker className="mr-3 text-indigo-600" size={28} />
            A/B Testing Module
          </h1>
          <p className="text-slate-500 mt-1">Multi-variate testing for thumbnails and titles.</p>
        </div>
        {experimentState !== 'setup' && (
          <div className="flex items-center space-x-3 bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm">
            <div className={`w-2.5 h-2.5 rounded-full ${experimentState === 'running' ? 'bg-indigo-500 animate-pulse' : 'bg-emerald-500'}`} />
            <span className="text-sm font-bold text-slate-700">
              {experimentState === 'running' ? `Running: Hour ${hoursPassed}` : `Completed at Hour ${hoursPassed}`}
            </span>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* SETUP PHASE */}
        {experimentState === 'setup' && (
          <motion.div 
            key="setup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Inputs */}
              <Card className="p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                  <span className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center mr-2 text-xs">1</span>
                  Define Variants
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Title Variant A</label>
                    <input type="text" value={titleA} onChange={e => setTitleA(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Title Variant B</label>
                    <input type="text" value={titleB} onChange={e => setTitleB(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900" />
                  </div>
                  <div className="border-t border-slate-100 pt-6">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Thumbnail Variant A (URL)</label>
                    <input type="text" value={thumbA} onChange={e => setThumbA(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Thumbnail Variant B (URL)</label>
                    <input type="text" value={thumbB} onChange={e => setThumbB(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900" />
                  </div>
                </div>
              </Card>

              {/* Combinations Preview */}
              <Card className="p-6 bg-slate-50/50">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center">
                    <span className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center mr-2 text-xs">2</span>
                    Preview Combinations
                  </h3>
                  <span className="px-2 py-1 bg-slate-200 text-slate-600 rounded text-xs font-bold">4 Total</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: titleA, thumb: thumbA },
                    { title: titleA, thumb: thumbB },
                    { title: titleB, thumb: thumbA },
                    { title: titleB, thumb: thumbB },
                  ].map((combo, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                      <div className="h-24 bg-slate-200">
                        <img src={combo.thumb} alt={`Combo ${idx+1}`} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">{combo.title}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Button variant="primary" className="w-full py-3" onClick={handleStartExperiment}>
                    <Play size={18} className="mr-2" /> Start Experiment
                  </Button>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* DASHBOARD PHASE */}
        {experimentState !== 'setup' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Top Stats & History Log */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 p-6 flex flex-col justify-center relative overflow-hidden bg-gradient-to-br from-indigo-900 to-slate-900 text-white">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px]" />
                <div className="relative z-10 flex justify-between items-center">
                  <div>
                    <h3 className="text-indigo-200 font-medium tracking-wide text-sm uppercase mb-1">Experiment Status</h3>
                    <h2 className="text-3xl font-bold">
                      {experimentState === 'completed' ? 'Winner Locked' : 'Analyzing Traffic'}
                    </h2>
                    <p className="text-slate-400 mt-2 text-sm max-w-md">
                      {experimentState === 'completed' 
                        ? 'Statistical significance achieved. Traffic is now routed 100% to the winning variant.' 
                        : 'Traffic is being evenly distributed across 4 variants. The algorithm will automatically lock the winner when confidence > 95%.'}
                    </p>
                  </div>
                  {experimentState === 'completed' ? (
                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center border-4 border-emerald-500/30">
                      <Lock size={32} className="text-emerald-400" />
                    </div>
                  ) : (
                    <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center border-4 border-indigo-500/30">
                      <RefreshCcw size={32} className="text-indigo-400 animate-spin-slow" />
                    </div>
                  )}
                </div>
              </Card>

              <Card className="p-0 overflow-hidden flex flex-col h-48">
                <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800">History Log</h3>
                  <Clock size={14} className="text-slate-400" />
                </div>
                <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
                  {[...historyLog].reverse().map((item, idx) => (
                    <div key={idx} className="flex text-sm">
                      <span className="w-12 shrink-0 text-slate-400 font-medium text-xs mt-0.5">Hr {item.hour}</span>
                      <span className="text-slate-700">{item.log}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Variant Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {variants.map((v) => {
                const isWinner = winnerId === v.id;
                const isLoser = experimentState === 'completed' && !isWinner;
                
                return (
                  <motion.div layout key={v.id}>
                    <Card className={`overflow-hidden h-full flex flex-col transition-all duration-500 ${isWinner ? 'ring-4 ring-emerald-400 shadow-xl scale-105 z-10' : ''} ${isLoser ? 'opacity-60 grayscale-[0.5]' : ''}`}>
                      <div className="relative h-32 bg-slate-200">
                        <img src={v.thumbnail} alt={`Combo ${v.id}`} className="w-full h-full object-cover" />
                        {isWinner && (
                          <div className="absolute top-3 right-3 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center">
                            <CheckCircle2 size={12} className="mr-1" />
                            Winner Selected
                          </div>
                        )}
                        <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur text-white px-2 py-1 rounded text-xs font-bold">
                          Var {v.id}
                        </div>
                      </div>
                      <div className="p-4 border-b border-slate-100 min-h-[80px]">
                        <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">{v.title}</h4>
                      </div>
                      
                      <div className="p-4 flex-1 flex flex-col justify-between bg-slate-50/50">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <span className="block text-[10px] uppercase font-bold text-slate-400 mb-1 flex items-center">
                              <Eye size={10} className="mr-1" /> Views
                            </span>
                            <span className="text-lg font-bold text-slate-700">{v.views.toLocaleString()}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase font-bold text-slate-400 mb-1 flex items-center">
                              <Clock size={10} className="mr-1" /> Watch
                            </span>
                            <span className="text-lg font-bold text-slate-700">{v.watchTime}s</span>
                          </div>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between shadow-sm">
                          <div>
                            <span className="block text-[10px] uppercase font-bold text-slate-400 mb-0.5">CTR</span>
                            <span className={`text-2xl font-black ${isWinner ? 'text-emerald-600' : 'text-indigo-600'}`}>
                              {v.ctr}%
                            </span>
                          </div>
                          <div className="h-10 flex items-center shrink-0 ml-2">
                            {renderChart(v.ctrHistory, isWinner ? '#10b981' : '#6366f1')}
                          </div>
                        </div>

                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
