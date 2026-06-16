import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Play, Sparkles, X, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

interface AutoFixModalProps {
  isOpen: boolean;
  onClose: () => void;
  issueTitle?: string;
  impact?: string;
}

type ModalState = 'confirm' | 'processing' | 'success';

export const AutoFixModal: React.FC<AutoFixModalProps> = ({ isOpen, onClose, issueTitle, impact }) => {
  const { toast } = useToast();
  const [modalState, setModalState] = useState<ModalState>('confirm');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setModalState('confirm');
      setProgress(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (modalState === 'processing') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setModalState('success'), 300);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [modalState]);

  const handleApply = () => {
    setModalState('processing');
  };

  const handleFinish = () => {
    toast(`Successfully applied auto-fix for: ${issueTitle}`, 'success');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={modalState !== 'processing' ? onClose : undefined}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative bg-white rounded-2xl shadow-2xl w-[500px] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-premium-border flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center space-x-2 text-indigo-700">
                <Sparkles size={18} />
                <h3 className="font-bold">AI Auto Fix</h3>
              </div>
              {modalState !== 'processing' && (
                <button onClick={onClose} className="p-1.5 text-slate-400 hover:bg-slate-200 rounded-full transition-colors">
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Content Body */}
            <div className="p-6">
              {modalState === 'confirm' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Apply Recommended Fix?</h4>
                    <p className="text-sm text-slate-600 mb-4">
                      The AI will automatically modify the underlying content to resolve: 
                      <span className="font-semibold text-slate-900 block mt-1">"{issueTitle}"</span>
                    </p>
                    
                    <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center space-x-3">
                      <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg shrink-0">
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-emerald-800 uppercase tracking-wider mb-0.5">Estimated Impact</span>
                        <span className="block text-sm font-semibold text-emerald-700">{impact || '+11% Recovery'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3 justify-end">
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button variant="primary" onClick={handleApply}>
                      <Play size={16} className="mr-2" /> Start Auto Fix
                    </Button>
                  </div>
                </motion.div>
              )}

              {modalState === 'processing' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-6 flex flex-col items-center">
                  <Loader2 size={48} className="animate-spin text-indigo-600 mb-6" />
                  <h4 className="text-lg font-bold text-slate-900 mb-2">AI is working...</h4>
                  <p className="text-sm text-slate-500 mb-6 text-center">Please wait while we simulate and apply the optimal configuration.</p>
                  
                  {/* Progress Bar */}
                  <div className="w-full max-w-sm bg-slate-100 rounded-full h-2 mb-2 overflow-hidden relative">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-400">{progress}%</span>
                </motion.div>
              )}

              {modalState === 'success' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="flex flex-col items-center text-center mb-6">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Fix Applied Successfully</h4>
                    <p className="text-sm text-slate-500">The dashboard has been updated.</p>
                  </div>

                  {/* Action History Timeline */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Action History</h5>
                    <div className="space-y-4">
                      {[
                        { title: 'Problem detected', time: '10 mins ago', active: true },
                        { title: 'AI analyzed metrics', time: '5 mins ago', active: true },
                        { title: 'Suggestion generated', time: '1 min ago', active: true },
                        { title: 'User approved Auto-Fix', time: 'Just now', active: true },
                        { title: 'Applied successfully', time: 'Just now', active: true }
                      ].map((step, idx, arr) => (
                        <div key={idx} className="flex items-start relative">
                          {idx !== arr.length - 1 && (
                            <div className="absolute left-2.5 top-5 bottom-[-16px] w-px bg-emerald-200" />
                          )}
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 shadow-sm z-10 ${step.active ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                            <CheckCircle2 size={12} />
                          </div>
                          <div className="ml-3">
                            <span className="block text-sm font-semibold text-slate-700">{step.title}</span>
                            <span className="block text-[10px] text-slate-400 font-medium">{step.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="primary" onClick={handleFinish}>Done</Button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
