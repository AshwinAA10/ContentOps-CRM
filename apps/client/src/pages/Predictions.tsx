import React, { useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Sparkles, BrainCircuit, Target, TrendingUp, AlertTriangle, ShieldCheck, Zap, BarChart4, ChevronDown } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';

const mockData = [
  { subject: 'Reach Potential', A: 85, fullMark: 100 },
  { subject: 'Virality', A: 72, fullMark: 100 },
  { subject: 'Posting Risk', A: 25, fullMark: 100 }, // Lower is better in reality, but for radar we chart the raw score
  { subject: 'Hook Strength', A: 94, fullMark: 100 },
  { subject: 'Audience Match', A: 88, fullMark: 100 },
  { subject: 'Trend Alignment', A: 78, fullMark: 100 },
];

export const Predictions: React.FC = () => {
  const [selectedAsset, setSelectedAsset] = useState('Q3_Campaign_Hero.jpg');

  return (
    <div className="pb-12 max-w-[1200px] mx-auto min-h-[calc(100vh-80px)]">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center">
            <BrainCircuit className="mr-3 text-indigo-600" size={28} />
            Predictive Intelligence
          </h1>
          <p className="text-slate-500 mt-1">Pre-flight AI analysis and performance forecasting.</p>
        </div>
        
        <div className="flex items-center space-x-3 bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
          <div className="w-8 h-8 rounded bg-indigo-100 flex items-center justify-center text-indigo-700">
            <BarChart4 size={16} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Analyzing Asset</p>
            <p className="text-sm font-semibold text-slate-700 flex items-center">
              {selectedAsset} <ChevronDown size={14} className="ml-1 text-slate-400" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Radar Chart Section */}
        <Card className="lg:col-span-2 p-6 flex flex-col h-[500px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center">
              <Target className="mr-2 text-indigo-500" size={20} />
              Vector Analysis
            </h3>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold border border-indigo-100 flex items-center">
              <Sparkles size={12} className="mr-1" /> Model v4.2 Active
            </span>
          </div>
          
          <div className="flex-1 w-full h-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={mockData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Radar
                  name="Prediction Model"
                  dataKey="A"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fill="#6366f1"
                  fillOpacity={0.2}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#4f46e5', fontWeight: 'bold' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* AI Explanation & Confidence Section */}
        <div className="space-y-6 flex flex-col h-[500px]">
          
          {/* Confidence Score */}
          <Card className="p-6 bg-gradient-to-br from-indigo-600 to-violet-700 text-white relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
            <div className="relative z-10">
              <h4 className="text-indigo-100 font-medium text-sm mb-1 uppercase tracking-wider">Model Confidence</h4>
              <div className="flex items-baseline space-x-2">
                <span className="text-5xl font-black">94<span className="text-3xl">%</span></span>
                <span className="text-indigo-200 font-medium text-sm">High Reliability</span>
              </div>
              <p className="text-indigo-100 text-xs mt-4 leading-relaxed">
                Based on historical matching against 1.2M similar top-performing assets in your industry sector.
              </p>
            </div>
          </Card>

          {/* AI Explanation Panel */}
          <Card className="p-0 flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center">
              <BrainCircuit size={18} className="text-indigo-500 mr-2" />
              <h3 className="font-bold text-slate-800">AI Insights</h3>
            </div>
            
            <div className="p-5 flex-1 overflow-y-auto custom-scrollbar space-y-4">
              
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="flex">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mr-3">
                  <Zap size={14} className="text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">Strong Hook</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">The first 3 seconds contain high visual contrast and an engaging text overlay. Expect 80%+ retention past the hook window.</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="flex">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mr-3">
                  <Target size={14} className="text-indigo-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">Historical Similarity: 91%</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">This asset structurally matches your top 5 performing posts from Q2, specifically in pacing and color grading.</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="flex">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mr-3">
                  <AlertTriangle size={14} className="text-amber-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">CTA Could Improve</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">The call-to-action appears late (last 2 seconds) and lacks clear directional language. Consider extending the end card duration.</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="flex">
                <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center shrink-0 mr-3">
                  <TrendingUp size={14} className="text-rose-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">Posting Time Sub-optimal</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">Your scheduled slot (Tues 9 AM) shows a 15% drop in audience availability compared to Thurs 2 PM.</p>
                </div>
              </motion.div>

            </div>
          </Card>
        </div>
      </div>

    </div>
  );
};
