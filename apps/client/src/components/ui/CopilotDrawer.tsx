import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { Button } from './Button';

interface CopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CopilotDrawer: React.FC<CopilotDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm your ContentOps AI. I can help you draft posts, analyze campaign performance, or suggest formatting. How can I help?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'assistant', text: "I've analyzed the recent trends. It looks like carousel posts are outperforming single images by 45%. Would you like me to draft a carousel script for your next campaign?" }]);
    }, 1500);
  };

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
            className="fixed right-0 top-0 bottom-0 w-[400px] bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.05)] z-50 flex flex-col border-l border-premium-border"
          >
            {/* Header */}
            <div className="h-16 border-b border-premium-border px-6 flex items-center justify-between shrink-0 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
              <div className="flex items-center space-x-2 text-indigo-700">
                <Sparkles size={18} />
                <h2 className="font-bold">Operations Copilot</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'assistant' ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={`text-sm p-4 rounded-2xl max-w-[85%] shadow-sm ${msg.role === 'assistant' ? 'bg-white border border-premium-border text-slate-700 rounded-tl-none' : 'bg-indigo-600 text-white rounded-tr-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Bot size={16} />
                  </div>
                  <div className="text-sm p-4 rounded-2xl bg-white border border-premium-border text-slate-500 rounded-tl-none flex items-center space-x-2">
                    <Loader2 size={16} className="animate-spin text-indigo-500" />
                    <span>Analyzing...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-premium-border bg-white shrink-0">
              <div className="relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask Copilot..."
                  className="w-full resize-none rounded-xl border border-premium-border bg-slate-50 p-3 pr-12 text-sm shadow-inner focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 custom-scrollbar outline-none transition-all min-h-[80px]"
                />
                <Button 
                  onClick={handleSend}
                  variant="primary" 
                  disabled={!input.trim() || isTyping}
                  className="absolute bottom-2 right-2 p-2 h-auto rounded-lg"
                >
                  <Send size={16} />
                </Button>
              </div>
              <p className="text-[10px] text-center text-slate-400 mt-2">AI can make mistakes. Verify important outputs.</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
