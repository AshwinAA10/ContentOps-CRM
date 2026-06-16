import React from 'react';
import { Download, Copy, CalendarPlus, Archive, Sparkles, FileText, Film, Image as ImageIcon, Music, Type, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../ui/Toast';
import { useDataStore } from '../../store/dataStore';

interface AssetCardProps {
  asset: any;
  isSelected?: boolean;
  onToggleSelect?: (id: string) => void;
  onClick?: () => void;
}

export const AssetCard: React.FC<AssetCardProps> = ({ asset, isSelected = false, onToggleSelect, onClick }) => {
  const { toast } = useToast();
  const deleteAsset = useDataStore(state => state.deleteAsset);
  const getTypeIcon = () => {
    switch (asset.type) {
      case 'VIDEO': return <Film size={16} />;
      case 'DOCUMENT': return <FileText size={16} />;
      case 'AUDIO': return <Music size={16} />;
      case 'JSON': return <Type size={16} />;
      default: return <ImageIcon size={16} />;
    }
  };

  const getStatusStyle = () => {
    switch (asset.status) {
      case 'Approved': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Review': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className={`group bg-white rounded-2xl border ${isSelected ? 'border-indigo-500 shadow-md ring-1 ring-indigo-500' : 'border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]'} overflow-hidden flex flex-col relative transition-all`}
    >
      {/* Thumbnail Area */}
      <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden flex items-center justify-center">
        {asset.url && asset.type === 'IMAGE' ? (
          <img src={asset.url} alt={asset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:scale-110 transition-transform duration-500">
            {getTypeIcon()}
          </div>
        )}

        {/* Selection Checkbox */}
        <div 
          onClick={(e) => { e.stopPropagation(); onToggleSelect?.(asset.id); }}
          className={`absolute top-3 left-3 w-5 h-5 rounded flex items-center justify-center cursor-pointer transition-colors z-20 ${
            isSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white/80 border-slate-300 opacity-0 group-hover:opacity-100 hover:bg-white border'
          }`}
        >
          {isSelected && <Check size={14} className="text-white" />}
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col items-end space-y-1 z-10">
          <div className="flex space-x-2">
            <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border backdrop-blur-md ${getStatusStyle()}`}>
              {asset.status || 'Draft'}
            </span>
            {asset.platform && (
              <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border border-white/20 bg-black/40 text-white backdrop-blur-md">
                {asset.platform}
              </span>
            )}
          </div>
          
          {/* Expiration Badges */}
          {asset.expirationStatus && (
            <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border backdrop-blur-md ${
              asset.expirationStatus === '30 Days Left' ? 'bg-amber-500/90 text-white border-amber-600' :
              asset.expirationStatus === 'Archive Soon' ? 'bg-orange-500/90 text-white border-orange-600' :
              asset.expirationStatus === 'Expired' ? 'bg-rose-500/90 text-white border-rose-600' :
              'bg-slate-800/90 text-white border-slate-900'
            }`}>
              {asset.expirationStatus}
            </span>
          )}
        </div>

        {/* Hover Actions Overlay */}
        <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-2 backdrop-blur-[2px] z-10 pointer-events-none">
          <div className="flex items-center space-x-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 pointer-events-auto">
            <button onClick={(e) => { e.stopPropagation(); toast('Previewing asset...', 'info'); }} title="Preview" className="w-8 h-8 bg-white text-slate-700 rounded-full flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 shadow-lg transition-colors">
              <ImageIcon size={14} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); toast('Downloading asset...', 'success'); }} title="Download" className="w-8 h-8 bg-white text-slate-700 rounded-full flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 shadow-lg transition-colors">
              <Download size={14} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); toast('Asset duplicated', 'success'); }} title="Duplicate" className="w-8 h-8 bg-white text-slate-700 rounded-full flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 shadow-lg transition-colors">
              <Copy size={14} />
            </button>
          </div>
          <div className="flex items-center space-x-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 pointer-events-auto">
            <button onClick={(e) => { e.stopPropagation(); toast('Opening scheduler...', 'info'); }} title="Schedule" className="w-8 h-8 bg-white text-slate-700 rounded-full flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 shadow-lg transition-colors">
              <CalendarPlus size={14} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); deleteAsset(asset.id); toast('Asset archived', 'info'); }} title="Archive" className="w-8 h-8 bg-white text-slate-700 rounded-full flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 shadow-lg transition-colors">
              <Archive size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Details Area */}
      <div 
        className="p-4 flex flex-col flex-1 cursor-pointer"
        onClick={() => onClick ? onClick() : onToggleSelect?.(asset.id)}
      >
        <h3 className="font-semibold text-slate-900 truncate" title={asset.name}>{asset.name}</h3>
        <p className="text-xs text-slate-500 mt-1 truncate">{asset.campaign || 'No Campaign'}</p>
        
        <div className="mt-auto pt-4 flex items-center justify-between text-xs text-slate-400 font-medium">
          <div className="flex items-center space-x-2">
            <span>{asset.fileSize || '2.4 MB'}</span>
            <span>•</span>
            <span>{asset.dimensions || '1080x1080'}</span>
          </div>
          <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600 border border-slate-200" title={asset.owner || 'User'}>
            {asset.owner?.[0] || 'U'}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
