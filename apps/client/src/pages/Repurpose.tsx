import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Video, Play, CheckCircle2, Loader2, Sparkles, Image as ImageIcon, Link as LinkIcon, AlertCircle, Edit2, PlayCircle, ArrowRight, Wand2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { useDataStore } from '../store/dataStore';
import { useNavigate } from 'react-router-dom';

type ProcessingStep = {
  id: string;
  label: string;
  status: 'pending' | 'running' | 'completed';
};

type GeneratedShort = {
  id: string;
  thumbnail: string;
  length: string;
  hook: string;
  engagement: string;
  caption: string;
  status: 'Pending Approval' | 'Approved' | 'Rejected';
};

export const Repurpose: React.FC = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const addApproval = useDataStore((state) => state.addApproval);

  const [workflowState, setWorkflowState] = useState<'upload' | 'processing' | 'results'>('upload');
  const [url, setUrl] = useState('');
  const [steps, setSteps] = useState<ProcessingStep[]>([
    { id: 'transcribe', label: 'Transcription', status: 'pending' },
    { id: 'scene', label: 'Scene Detection', status: 'pending' },
    { id: 'hook', label: 'Hook Detection', status: 'pending' },
    { id: 'generate', label: 'Short Generation', status: 'pending' },
    { id: 'caption', label: 'Caption Generation', status: 'pending' },
  ]);

  const [shorts, setShorts] = useState<GeneratedShort[]>([]);
  const [editingCaptionId, setEditingCaptionId] = useState<string | null>(null);
  const [captionEditVal, setCaptionEditVal] = useState('');

  const handleStartProcessing = () => {
    if (!url.trim()) {
      toast('Please enter a valid YouTube URL', 'error');
      return;
    }
    setWorkflowState('processing');
  };

  useEffect(() => {
    if (workflowState === 'processing') {
      let currentStepIndex = 0;

      const processNextStep = () => {
        if (currentStepIndex < steps.length) {
          setSteps((prev) =>
            prev.map((step, idx) => {
              if (idx === currentStepIndex) return { ...step, status: 'running' };
              if (idx < currentStepIndex) return { ...step, status: 'completed' };
              return step;
            })
          );
          
          setTimeout(() => {
            currentStepIndex++;
            processNextStep();
          }, 1500); // simulate each step taking 1.5s
        } else {
          // All steps complete
          setSteps((prev) => prev.map((step) => ({ ...step, status: 'completed' })));
          setTimeout(() => {
            setShorts([
              {
                id: 'short-1',
                thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                length: '0:45',
                hook: 'The Secret to 10x Content ROI...',
                engagement: '9.2%',
                caption: 'Stop wasting time creating net-new content every day. Here is the framework we use to generate 30 pieces of content from a single 10-minute video. 🚀\n\n#ContentOps #Marketing #Growth',
                status: 'Pending Approval'
              },
              {
                id: 'short-2',
                thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                length: '0:32',
                hook: 'Why Your Approvals Take Forever',
                engagement: '8.5%',
                caption: 'Approval bottlenecks are silently killing your marketing pipeline. Here are the 3 changes you need to make to your review process today. 👇\n\n#Operations #Workflow',
                status: 'Pending Approval'
              },
              {
                id: 'short-3',
                thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                length: '0:58',
                hook: '3 Tools to Automate Content Ops',
                engagement: '11.4%',
                caption: 'Automation isn\'t just a buzzword. It\'s the only way a lean team can act like an enterprise powerhouse. Save this post for the 3 tools you need to integrate. ⚡️\n\n#TechStack #Automation',
                status: 'Pending Approval'
              }
            ]);
            setWorkflowState('results');
          }, 500);
        }
      };

      processNextStep();
    }
  }, [workflowState]);

  const handleApprove = (short: GeneratedShort) => {
    // Add to global approval queue
    addApproval({
      id: `app-rep-${Date.now()}`,
      title: short.hook,
      requester: { name: 'AI Repurposer', avatar: 'AI' },
      submittedAt: new Date().toISOString(),
      status: 'Pending',
      campaign: 'Repurposed Content',
      platform: 'Instagram',
      original: { text: short.caption },
      proposed: { text: short.caption },
      comments: []
    });

    toast(`Approved "${short.hook}". Moved to Approval Queue.`, 'success');

    // Remove from local list
    setShorts(prev => prev.filter(s => s.id !== short.id));
  };

  const handleReject = (id: string) => {
    toast('Short rejected and discarded', 'info');
    setShorts(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="pb-12 max-w-[1200px] mx-auto h-[calc(100vh-80px)] flex flex-col">
      <div className="mb-8 flex items-end justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center">
            <Wand2 className="mr-3 text-indigo-600" size={28} />
            AI Content Repurposer
          </h1>
          <p className="text-slate-500 mt-1">Transform long-form videos into viral short-form content automatically.</p>
        </div>
        {workflowState === 'results' && (
          <Button variant="secondary" onClick={() => {
            setWorkflowState('upload');
            setSteps(steps.map(s => ({ ...s, status: 'pending' })));
            setUrl('');
          }}>
            Repurpose Another Video
          </Button>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {/* UPLOAD STATE */}
          {workflowState === 'upload' && (
            <motion.div 
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center"
            >
              <Card className="w-full max-w-2xl p-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-6">
                  <Video size={36} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Paste a YouTube Link</h2>
                <p className="text-slate-500 mb-8 max-w-md">Our AI will analyze the video, identify the most engaging moments, and automatically generate optimized Shorts.</p>
                
                <div className="w-full max-w-lg relative mb-6">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <LinkIcon size={20} />
                  </div>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-900 text-lg shadow-inner"
                  />
                </div>

                <Button 
                  variant="primary" 
                  size="lg" 
                  onClick={handleStartProcessing}
                  className="w-full max-w-lg shadow-premium-sm text-lg py-4 flex justify-center items-center"
                >
                  <Sparkles size={20} className="mr-2" />
                  Generate Shorts
                </Button>

                <div className="mt-8 flex items-center space-x-4 text-sm text-slate-400 font-medium">
                  <span className="flex items-center"><CheckCircle2 size={16} className="mr-1 text-emerald-500" /> Auto-Captions</span>
                  <span className="flex items-center"><CheckCircle2 size={16} className="mr-1 text-emerald-500" /> Viral Hooks</span>
                  <span className="flex items-center"><CheckCircle2 size={16} className="mr-1 text-emerald-500" /> B-Roll Inserts</span>
                </div>
              </Card>
            </motion.div>
          )}

          {/* PROCESSING STATE */}
          {workflowState === 'processing' && (
            <motion.div 
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col items-center justify-center"
            >
              <Card className="w-full max-w-xl p-10 border-indigo-200 shadow-premium-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />
                
                <div className="flex flex-col items-center mb-10 relative z-10">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full border-4 border-indigo-100 flex items-center justify-center bg-white relative z-10 shadow-lg">
                      <Sparkles size={40} className="text-indigo-600 animate-pulse" />
                    </div>
                    <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mt-6">AI is Repurposing...</h3>
                  <p className="text-slate-500 mt-2">Extracting the most engaging moments</p>
                </div>

                <div className="space-y-5 relative z-10">
                  {steps.map((step, idx) => (
                    <div key={step.id} className="flex items-center">
                      <div className="w-8 flex justify-center shrink-0">
                        {step.status === 'completed' ? (
                          <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                            <CheckCircle2 size={14} />
                          </div>
                        ) : step.status === 'running' ? (
                          <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shadow-sm">
                            <Loader2 size={14} className="animate-spin" />
                          </div>
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-slate-200" />
                        )}
                      </div>
                      <div className={`ml-4 text-sm font-semibold transition-colors duration-300 ${
                        step.status === 'completed' ? 'text-slate-900' :
                        step.status === 'running' ? 'text-indigo-600' : 'text-slate-400'
                      }`}>
                        {step.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {/* RESULTS STATE */}
          {workflowState === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 overflow-y-auto custom-scrollbar"
            >
              {shorts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-500">
                  <CheckCircle2 size={48} className="text-emerald-500 mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">All Shorts Processed</h3>
                  <p>Check the Approval Queue or Dashboard for pending items.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence>
                    {shorts.map((short) => (
                      <motion.div 
                        key={short.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                      >
                        <Card className="flex flex-col h-full overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-premium-border">
                          {/* Thumbnail Header */}
                          <div className="relative h-48 bg-slate-900 overflow-hidden group">
                            <img src={short.thumbnail} alt={short.hook} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/40 cursor-pointer" onClick={() => toast('Playing preview...', 'info')}>
                              <PlayCircle size={48} className="text-white drop-shadow-md" />
                            </div>
                            <div className="absolute top-3 left-3 px-2 py-1 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold rounded-md">
                              {short.length}
                            </div>
                            <div className="absolute top-3 right-3 px-2 py-1 bg-indigo-500 text-white text-xs font-bold rounded-md flex items-center shadow-md">
                              <Sparkles size={12} className="mr-1" />
                              {short.engagement} Predicted
                            </div>
                          </div>

                          <div className="p-5 flex-1 flex flex-col">
                            <div className="mb-4">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-1 rounded-md mb-2 inline-block">
                                {short.status}
                              </span>
                              <h3 className="font-bold text-slate-900 leading-tight text-lg mb-2">{short.hook}</h3>
                              
                              {/* Caption Editor */}
                              {editingCaptionId === short.id ? (
                                <div className="mt-2">
                                  <textarea 
                                    className="w-full text-sm text-slate-600 border border-slate-300 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500 outline-none resize-none h-24"
                                    value={captionEditVal}
                                    onChange={(e) => setCaptionEditVal(e.target.value)}
                                  />
                                  <div className="flex justify-end mt-2 space-x-2">
                                    <Button variant="ghost" size="sm" onClick={() => setEditingCaptionId(null)}>Cancel</Button>
                                    <Button variant="primary" size="sm" onClick={() => {
                                      setShorts(prev => prev.map(s => s.id === short.id ? { ...s, caption: captionEditVal } : s));
                                      setEditingCaptionId(null);
                                      toast('Caption updated', 'success');
                                    }}>Save</Button>
                                  </div>
                                </div>
                              ) : (
                                <div className="mt-2 relative group">
                                  <p className="text-sm text-slate-600 line-clamp-3 whitespace-pre-wrap">{short.caption}</p>
                                  <button 
                                    onClick={() => { setEditingCaptionId(short.id); setCaptionEditVal(short.caption); }}
                                    className="absolute top-0 right-0 p-1.5 bg-white border border-slate-200 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-indigo-600"
                                  >
                                    <Edit2 size={14} />
                                  </button>
                                </div>
                              )}
                            </div>

                            <div className="mt-auto pt-4 border-t border-slate-100 flex space-x-2">
                              <Button variant="secondary" className="flex-1" onClick={() => handleReject(short.id)}>
                                Reject
                              </Button>
                              <Button variant="primary" className="flex-1" onClick={() => handleApprove(short)}>
                                Approve
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
