import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Eye, Check, Copy } from 'lucide-react';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

interface AIActionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  contextTitle?: string;
}

export const AIActionDrawer: React.FC<AIActionDrawerProps> = ({ isOpen, onClose, contextTitle }) => {
  const { toast } = useToast();

  const suggestions = [
    {
      id: 1,
      type: 'Alternative Hook',
      content: 'Struggling with low CTR? Here are 3 proven strategies to instantly boost your engagement metrics...',
      impact: '+12% CTR'
    },
    {
      id: 2,
      type: 'Alternative CTA',
      content: '👉 Swipe through to see the exact framework we used to achieve this. Link in bio for the full template.',
      impact: '+8% Conversion'
    },
    {
      id: 3,
      type: 'Alternative Carousel Structure',
      content: 'Slide 1: Hook | Slide 2: The Problem | Slide 3: The Framework | Slide 4: Case Study | Slide 5: CTA',
      impact: '+15% Read-through'
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%', opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.5 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-[450px] bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.05)] z-50 flex flex-col border-l border-premium-border"
          >
            {/* Header */}
            <div className="h-20 border-b border-premium-border px-6 flex items-center justify-between shrink-0 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
              <div>
                <div className="flex items-center space-x-2 text-indigo-700 mb-1">
                  <Sparkles size={16} />
                  <h2 className="font-bold text-sm tracking-wide uppercase">Generate Alternatives</h2>
                </div>
                <p className="text-xs text-slate-500 font-medium truncate max-w-[300px]">
                  {contextTitle || 'Analyzing Context...'}
                </p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700">AI Suggestions (3)</span>
                <span className="text-xs px-2 py-1 bg-emerald-100 text-emerald-700 font-bold rounded-md">High Confidence</span>
              </div>

              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-indigo-300 transition-colors group">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-slate-900 text-sm">{suggestion.type}</h3>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                      {suggestion.impact}
                    </span>
                  </div>
                  
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4">
                    <p className="text-sm text-slate-600 italic">"{suggestion.content}"</p>
                  </div>

                  <div className="flex space-x-2">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="flex-1 flex justify-center items-center"
                      onClick={() => { toast(`Applied ${suggestion.type}`, 'success'); onClose(); }}
                    >
                      <Check size={14} className="mr-1.5" />
                      Apply
                    </Button>
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="flex-1 flex justify-center items-center"
                      onClick={() => toast(`Previewing ${suggestion.type}...`, 'info')}
                    >
                      <Eye size={14} className="mr-1.5" />
                      Preview
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="flex-1 flex justify-center items-center text-slate-500 hover:text-slate-700"
                      onClick={() => toast(`Copied to clipboard`, 'success')}
                    >
                      <Copy size={14} className="mr-1.5" />
                      Copy
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
