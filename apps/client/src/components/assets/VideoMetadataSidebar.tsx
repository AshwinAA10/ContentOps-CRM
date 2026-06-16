import React from 'react';
import { X, Sparkles, Users, Box, MessageSquare, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoMetadataSidebarProps {
  asset: any | null;
  onClose: () => void;
}

export const VideoMetadataSidebar: React.FC<VideoMetadataSidebarProps> = ({ asset, onClose }) => {
  if (!asset) return null;

  const hasAiData = asset.aiMetadata !== undefined;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-y-0 right-0 w-80 bg-white shadow-2xl border-l border-slate-200 z-50 flex flex-col pt-[80px]"
      >
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <Sparkles size={16} className="text-indigo-500" />
            <h3 className="font-bold text-slate-800">AI Metadata</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-lg transition-colors text-slate-500">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 custom-scrollbar bg-white">
          <div className="mb-6">
            <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">{asset.name}</h4>
            <p className="text-xs text-slate-500 mt-1">{asset.type}</p>
          </div>

          {!hasAiData ? (
            <div className="text-center p-6 border border-dashed border-slate-200 rounded-xl bg-slate-50">
              <Sparkles size={24} className="mx-auto text-slate-400 mb-2" />
              <p className="text-sm text-slate-600 font-medium">No AI metadata available for this asset.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* People */}
              <div>
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                  <Users size={12} className="mr-1.5" /> People Detected
                </h5>
                <div className="flex flex-wrap gap-2">
                  {asset.aiMetadata.people.map((person: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md text-xs font-semibold">
                      {person}
                    </span>
                  ))}
                </div>
              </div>

              {/* Objects */}
              <div>
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                  <Box size={12} className="mr-1.5" /> Objects & Props
                </h5>
                <div className="flex flex-wrap gap-2">
                  {asset.aiMetadata.objects.map((obj: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-amber-50 text-amber-700 border border-amber-100 rounded-md text-xs font-semibold">
                      {obj}
                    </span>
                  ))}
                </div>
              </div>

              {/* Topics */}
              <div>
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                  <Tag size={12} className="mr-1.5" /> Topics
                </h5>
                <div className="flex flex-wrap gap-2">
                  {asset.aiMetadata.topics.map((topic: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md text-xs font-semibold">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Speech */}
              <div>
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                  <MessageSquare size={12} className="mr-1.5" /> Speech Snippets
                </h5>
                <div className="space-y-2">
                  {asset.aiMetadata.speech.map((speech: string, i: number) => (
                    <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-700 italic border-l-2 border-l-indigo-400">
                      "{speech}"
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
