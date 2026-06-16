import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Tag, FolderInput, Trash2, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

interface BulkActionsBarProps {
  selectedCount: number;
  onClearSelection: () => void;
}

export const BulkActionsBar: React.FC<BulkActionsBarProps> = ({ selectedCount, onClearSelection }) => {
  const { toast } = useToast();
  return (
    <AnimatePresence>
      {selectedCount > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center bg-slate-900/95 backdrop-blur-md border border-slate-700 shadow-2xl rounded-2xl p-2 pl-4 pr-3"
        >
          <div className="flex items-center space-x-3 pr-4 border-r border-slate-700">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500 text-white text-xs font-bold">
              {selectedCount}
            </span>
            <span className="text-sm font-medium text-slate-200">Assets selected</span>
          </div>

          <div className="flex items-center space-x-1 px-4 border-r border-slate-700">
            <button onClick={() => toast(`Downloading ${selectedCount} assets...`, 'success')} className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
              <Download size={16} />
              <span className="text-sm font-medium">Download</span>
            </button>
            <button onClick={() => toast(`Tagging ${selectedCount} assets...`, 'info')} className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
              <Tag size={16} />
              <span className="text-sm font-medium">Add Tags</span>
            </button>
            <button onClick={() => toast(`Moving ${selectedCount} assets...`, 'info')} className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
              <FolderInput size={16} />
              <span className="text-sm font-medium">Move</span>
            </button>
            <button onClick={() => { toast(`Deleted ${selectedCount} assets`, 'info'); onClearSelection(); }} className="flex items-center space-x-2 px-3 py-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors">
              <Trash2 size={16} />
              <span className="text-sm font-medium">Delete</span>
            </button>
          </div>

          <div className="pl-4">
            <button 
              onClick={onClearSelection}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Clear selection"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
