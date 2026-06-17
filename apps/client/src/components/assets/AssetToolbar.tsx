import React, { useState } from 'react';
import { Search, Filter, LayoutGrid, List as ListIcon, LayoutPanelTop, UploadCloud, ChevronDown, Sparkles, PlayCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

export type ViewType = 'grid' | 'list' | 'masonry';

interface AssetToolbarProps {
  view: ViewType;
  onViewChange: (view: ViewType) => void;
  onUploadClick: () => void;
}

export const AssetToolbar: React.FC<AssetToolbarProps> = ({ view, onViewChange, onUploadClick }) => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const handleFilterSelect = (filterName: string, option: string) => {
    toast(`Filtered ${filterName} by ${option}`, 'success');
    setActiveDropdown(null);
  };

  const FILTER_OPTIONS: Record<string, string[]> = {
    Type: ['Video', 'Image', 'Audio', 'Document'],
    Date: ['Last 7 Days', 'Last 30 Days', 'This Year', 'Older'],
    Author: ['Me', 'Team', 'External']
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.length > 5) {
      setIsSearching(true);
      setShowResults(true);
      setTimeout(() => setIsSearching(false), 800);
    } else {
      setShowResults(false);
    }
  };
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6 bg-slate-50/50 p-4 rounded-2xl border border-premium-border">
      
      {/* Search & Filters */}
      <div className="flex items-center gap-3 flex-1 flex-wrap">
        <div className="relative max-w-md w-full z-30">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Sparkles size={16} className="text-indigo-500" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Semantic Search (e.g. 'John wearing red shirt about APIs')"
            className="block w-full pl-10 pr-3 py-2 border border-indigo-200 rounded-xl text-sm bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow shadow-[0_0_10px_rgba(99,102,241,0.1)]"
          />
          
          <AnimatePresence>
            {showResults && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden"
              >
                {isSearching ? (
                  <div className="p-4 flex items-center justify-center text-indigo-600 space-x-2">
                    <Sparkles size={16} className="animate-pulse" />
                    <span className="text-sm font-semibold">AI is analyzing videos...</span>
                  </div>
                ) : (
                  <div>
                    <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase">Found 2 Timestamped Clips</span>
                    </div>
                    <div className="p-2 space-y-1">
                      <button onClick={() => toast('Jumping to 02:14...', 'success')} className="w-full text-left p-2 hover:bg-slate-50 rounded-lg transition-colors flex space-x-3 group">
                        <div className="w-16 h-10 bg-slate-200 rounded relative overflow-hidden shrink-0">
                          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&q=80" alt="clip" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle size={16} className="text-white" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-slate-900 leading-tight line-clamp-1">Product_Demo_Final.mp4</p>
                          <div className="flex items-center text-xs text-indigo-600 mt-1 font-medium">
                            <Clock size={12} className="mr-1" /> 02:14 - 02:28
                          </div>
                          <p className="text-xs text-slate-500 mt-1 italic">"...so when we hit the API endpoint, the response time is cut in half..."</p>
                        </div>
                      </button>
                      <button onClick={() => toast('Jumping to 05:42...', 'success')} className="w-full text-left p-2 hover:bg-slate-50 rounded-lg transition-colors flex space-x-3 group">
                        <div className="w-16 h-10 bg-slate-200 rounded relative overflow-hidden shrink-0">
                          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&q=80" alt="clip" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle size={16} className="text-white" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-slate-900 leading-tight line-clamp-1">Product_Demo_Final.mp4</p>
                          <div className="flex items-center text-xs text-indigo-600 mt-1 font-medium">
                            <Clock size={12} className="mr-1" /> 05:42 - 05:50
                          </div>
                          <p className="text-xs text-slate-500 mt-1 italic">"Make sure the red shirt is in frame."</p>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Dropdown filters */}
        {Object.entries(FILTER_OPTIONS).map(([name, options]) => (
          <div key={name} className="relative">
            <button 
              onClick={() => toggleDropdown(name)} 
              className={`flex items-center gap-1.5 px-3 py-2 border rounded-xl text-sm font-medium transition-colors ${activeDropdown === name ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              <span>{name}</span>
              <ChevronDown size={14} className={activeDropdown === name ? 'text-indigo-500' : 'text-slate-400'} />
            </button>
            <AnimatePresence>
              {activeDropdown === name && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="py-1">
                    {options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleFilterSelect(name, option)}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

        <button onClick={() => toast('More filters coming soon', 'info')} className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 text-slate-600 text-sm font-medium transition-colors">
          <Filter size={16} />
          <span>More Filters</span>
        </button>
      </div>

      {/* Actions & View Toggles */}
      <div className="flex items-center gap-4 shrink-0">
        {/* View Toggles */}
        <div className="flex bg-slate-200/50 p-1 rounded-xl">
          <button
            onClick={() => onViewChange('grid')}
            className={`p-1.5 rounded-lg transition-all ${view === 'grid' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            title="Grid View"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            onClick={() => onViewChange('list')}
            className={`p-1.5 rounded-lg transition-all ${view === 'list' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            title="List View"
          >
            <ListIcon size={18} />
          </button>
        </div>

        <div className="h-6 w-px bg-slate-200" />

        <Button onClick={onUploadClick} variant="primary" leftIcon={<UploadCloud size={18} />}>
          Upload Asset
        </Button>
      </div>
    </div>
  );
};
