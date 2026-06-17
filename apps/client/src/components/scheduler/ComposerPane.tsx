import React, { useState } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { Sparkles, Image as ImageIcon, Calendar as CalendarIcon, Clock, Monitor, Smartphone, Share2, MessageSquare, Plus, ArrowLeft, MoreHorizontal, History, ListOrdered, GripVertical, CheckCircle2, ChevronDown, Wand2, Target } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useDataStore } from '../../store/dataStore';
import { useSearchParams } from 'react-router-dom';

interface ComposerPaneProps {
  selectedDate: Date | null;
  onClearSelection: () => void;
  onSave: (data: any) => void;
}

export const ComposerPane: React.FC<ComposerPaneProps> = ({ selectedDate, onClearSelection, onSave }) => {
  const { campaigns } = useDataStore();
  const [content, setContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['linkedin']);

  // Smart Scheduling States
  const [isAutoQueue, setIsAutoQueue] = useState(false);
  const [priority, setPriority] = useState('Medium');
  const [dependency, setDependency] = useState('None');
  
  const [aiSimulationState, setAiSimulationState] = useState<'idle' | 'simulating' | 'done'>('idle');
  const [aiDecision, setAiDecision] = useState<any>(null);

  // Queue State
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = (searchParams.get('tab') as 'queue' | 'history') || 'queue';
  const [activeTab, setActiveTab] = useState<'queue' | 'history'>(urlTab);

  const handleTabChange = (tab: 'queue' | 'history') => {
    setActiveTab(tab);
    setSearchParams(prev => {
      prev.set('tab', tab);
      return prev;
    });
  };

  const [queueItems, setQueueItems] = useState([
    { id: '1', platform: 'linkedin', text: 'Excited to announce our latest feature rollout! 🚀', time: 'Today, 2:00 PM', isSmart: true },
    { id: '2', platform: 'twitter', text: 'Thread: 5 ways to optimize your CRM workflow 🧵', time: 'Today, 4:30 PM', isSmart: false },
    { id: '3', platform: 'instagram', text: 'Behind the scenes at the new office! 📸', time: 'Tomorrow, 10:00 AM', isSmart: true },
  ]);

  const historyItems = [
    { id: 'h1', platform: 'linkedin', text: 'Q2 Performance Report is now live...', time: 'Yesterday, 9:00 AM', status: 'Published' },
    { id: 'h2', platform: 'twitter', text: 'Did you know you can automate...', time: 'Yesterday, 2:15 PM', status: 'Published' },
  ];

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform) ? prev.filter(p => p !== platform) : [...prev, platform]
    );
  };

  const handleAIWriter = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setContent('Excited to announce our latest feature rollout! 🚀 We\'ve been listening to your feedback and completely redesigned the ContentOps CRM to help you manage media faster than ever. \n\nCheck out the new Premium UI and let us know what you think! 👇\n\n#ContentOps #SaaS #ProductUpdate');
      setIsGenerating(false);
    }, 1500);
  };

  const handleSimulateAI = () => {
    setAiSimulationState('simulating');
    setTimeout(() => {
      setAiDecision({
        action: 'Delay',
        recommendation: 'Delay publishing by 6 hours.',
        reason: 'Previous post is still gaining engagement on LinkedIn. Scheduling this now will cannibalize reach. Optimal window found at 4:00 PM.',
        predictedTime: 'Today, 4:00 PM'
      });
      setAiSimulationState('done');
    }, 2500);
  };

  // If no date is selected, show Queue / History
  if (!selectedDate) {
    return (
      <div className="flex flex-col h-full bg-slate-50 border-l border-premium-border w-[400px] shrink-0 z-10 relative">
        <div className="p-6 border-b border-premium-border bg-white flex flex-col justify-center space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Publishing Queue</h2>
            <Button variant="ghost" size="sm" onClick={() => onClearSelection()}><MoreHorizontal size={18} /></Button>
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-lg self-start">
            <button 
              onClick={() => handleTabChange('queue')} 
              className={`flex items-center px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${activeTab === 'queue' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <ListOrdered size={14} className="mr-1.5" /> Queue
            </button>
            <button 
              onClick={() => handleTabChange('history')} 
              className={`flex items-center px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${activeTab === 'history' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <History size={14} className="mr-1.5" /> History
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {activeTab === 'queue' ? (
            <Reorder.Group axis="y" values={queueItems} onReorder={setQueueItems} className="space-y-3">
              {queueItems.map((item) => (
                <Reorder.Item key={item.id} value={item}>
                  <Card className="p-4 flex items-start group cursor-grab active:cursor-grabbing hover:border-indigo-300 hover:shadow-md transition-all relative overflow-hidden">
                    <div className="mr-3 text-slate-300 group-hover:text-slate-500 cursor-grab mt-1 shrink-0">
                      <GripVertical size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-2">
                          <span className={`w-6 h-6 rounded bg-slate-100 flex items-center justify-center ${item.platform === 'linkedin' ? 'text-blue-600' : item.platform === 'twitter' ? 'text-sky-500' : 'text-pink-600'}`}>
                            {item.platform === 'linkedin' ? <Share2 size={12} /> : item.platform === 'twitter' ? <MessageSquare size={12} /> : <ImageIcon size={12} />}
                          </span>
                          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{item.platform}</p>
                        </div>
                        {item.isSmart && (
                          <span className="flex items-center text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                            <Sparkles size={10} className="mr-1" /> Smart
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-700 line-clamp-2 mb-2 font-medium">{item.text}</p>
                      <div className="flex items-center text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded inline-flex">
                        <Clock size={10} className="mr-1.5 text-slate-400" />
                        {item.time}
                      </div>
                    </div>
                  </Card>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          ) : (
            <div className="space-y-4">
              {historyItems.map((item) => (
                <div key={item.id} className="relative pl-6 pb-6 border-l-2 border-slate-200 last:border-0 last:pb-0">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center">
                    <CheckCircle2 size={10} className="text-emerald-600" />
                  </div>
                  <Card className="p-4 bg-slate-50/50 border-transparent shadow-none">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[11px] font-bold text-slate-500 uppercase">{item.platform}</p>
                      <span className="text-[10px] font-bold text-emerald-600">{item.status}</span>
                    </div>
                    <p className="text-xs text-slate-600 mb-2">{item.text}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{item.time}</p>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Composer Mode
  return (
    <div className="flex flex-col h-full bg-white border-l border-premium-border w-[450px] shrink-0 shadow-premium-sm relative z-20">
      {/* Header */}
      <div className="px-6 py-5 border-b border-premium-border flex items-center bg-slate-50/50 sticky top-0 z-20">
        <button onClick={onClearSelection} className="mr-3 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors">
          <ArrowLeft size={18} />
        </button>
        <h2 className="text-lg font-bold text-slate-900">Compose Post</h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
        
        {/* Platforms */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">Publish to</label>
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => togglePlatform('linkedin')}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${selectedPlatforms.includes('linkedin') ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-500 ring-offset-2' : 'bg-slate-50 border border-slate-200 text-slate-400 hover:bg-slate-100'}`}
            >
              <Share2 size={20} />
            </button>
            <button 
              onClick={() => togglePlatform('twitter')}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${selectedPlatforms.includes('twitter') ? 'bg-sky-100 text-sky-700 ring-2 ring-sky-500 ring-offset-2' : 'bg-slate-50 border border-slate-200 text-slate-400 hover:bg-slate-100'}`}
            >
              <MessageSquare size={20} />
            </button>
            <button 
              onClick={() => togglePlatform('instagram')}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${selectedPlatforms.includes('instagram') ? 'bg-pink-100 text-pink-700 ring-2 ring-pink-500 ring-offset-2' : 'bg-slate-50 border border-slate-200 text-slate-400 hover:bg-slate-100'}`}
            >
              <ImageIcon size={20} />
            </button>
          </div>
        </div>

        {/* Editor & AI */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-semibold text-slate-900">Post Content</label>
            <button 
              onClick={handleAIWriter}
              disabled={isGenerating}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white flex items-center space-x-1 hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-70"
            >
              {isGenerating ? (
                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Sparkles size={12} />
              )}
              <span>{isGenerating ? 'Enhancing...' : 'AI Enhance'}</span>
            </button>
          </div>
          <div className={`relative rounded-xl border transition-colors bg-white ${isGenerating ? 'border-purple-300 ring-4 ring-purple-100' : 'border-slate-200 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100'}`}>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What do you want to share?"
              className="w-full h-40 p-4 bg-transparent outline-none resize-none text-slate-700 placeholder-slate-400"
            />
          </div>
        </div>

        {/* Smart Scheduling Toggle */}
        <div className="bg-indigo-50/50 rounded-2xl border border-indigo-100 overflow-hidden">
          <div 
            className="p-4 flex items-center justify-between cursor-pointer"
            onClick={() => setIsAutoQueue(!isAutoQueue)}
          >
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mr-3">
                <Wand2 size={16} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Auto Queue Mode</h3>
                <p className="text-xs text-slate-500">Let AI pick the best posting time.</p>
              </div>
            </div>
            <div className={`w-10 h-6 rounded-full transition-colors relative ${isAutoQueue ? 'bg-indigo-600' : 'bg-slate-300'}`}>
              <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${isAutoQueue ? 'left-5' : 'left-1'}`} />
            </div>
          </div>

          <AnimatePresence>
            {isAutoQueue && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-4 pb-4 overflow-hidden"
              >
                <div className="pt-4 border-t border-indigo-100 space-y-4">
                  
                  {/* Priority & Dependency */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Priority</label>
                      <select 
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="w-full bg-white border border-indigo-100 rounded-lg text-sm p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Dependency</label>
                      <select 
                        value={dependency}
                        onChange={(e) => setDependency(e.target.value)}
                        className="w-full bg-white border border-indigo-100 rounded-lg text-sm p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option>None</option>
                        {campaigns.map(c => <option key={c.id}>After: {c.name}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* AI Simulation */}
                  {aiSimulationState === 'idle' && (
                    <Button onClick={handleSimulateAI} variant="secondary" className="w-full border-indigo-200 text-indigo-700 hover:bg-indigo-100">
                      <Target size={14} className="mr-2" /> Calculate Best Time
                    </Button>
                  )}

                  {aiSimulationState === 'simulating' && (
                    <div className="py-4 flex flex-col items-center justify-center bg-white rounded-xl border border-indigo-100">
                      <div className="w-5 h-5 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-2"></div>
                      <p className="text-xs font-medium text-slate-500">Analyzing audience overlap...</p>
                    </div>
                  )}

                  {aiSimulationState === 'done' && aiDecision && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-4 border border-emerald-200 shadow-sm">
                      <div className="flex items-center text-emerald-600 mb-2">
                        <CheckCircle2 size={16} className="mr-1.5" />
                        <span className="text-xs font-bold uppercase tracking-wider">{aiDecision.action}</span>
                      </div>
                      <p className="text-sm font-bold text-slate-900 mb-1">{aiDecision.recommendation}</p>
                      <p className="text-xs text-slate-600 leading-relaxed mb-3">{aiDecision.reason}</p>
                      <div className="bg-slate-50 rounded py-1.5 px-3 flex items-center justify-between text-xs font-medium border border-slate-100">
                        <span className="text-slate-500">Scheduled for</span>
                        <span className="text-indigo-600 font-bold">{aiDecision.predictedTime}</span>
                      </div>
                    </motion.div>
                  )}

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Traditional Date/Time (Hidden if AutoQueue resolved) */}
        {(!isAutoQueue || aiSimulationState !== 'done') && (
          <div className="grid grid-cols-2 gap-4 opacity-50 pointer-events-none">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Date</label>
              <div className="relative">
                <CalendarIcon size={16} className="absolute left-3 top-3 text-slate-400" />
                <input type="text" value={selectedDate?.toLocaleDateString() || 'Select Date'} readOnly className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 cursor-pointer" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Time</label>
              <div className="relative">
                <Clock size={16} className="absolute left-3 top-3 text-slate-400" />
                <input type="text" defaultValue="10:00 AM" readOnly className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700" />
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-premium-border bg-slate-50/50 flex space-x-3 sticky bottom-0 z-20">
        <Button variant="secondary" className="flex-1" onClick={onClearSelection}>
          Cancel
        </Button>
        <Button variant="primary" className="flex-1" onClick={() => { onSave({ content, platforms: selectedPlatforms, date: selectedDate }); onClearSelection(); }}>
          {isAutoQueue ? 'Add to Auto Queue' : 'Schedule Post'}
        </Button>
      </div>
    </div>
  );
};
