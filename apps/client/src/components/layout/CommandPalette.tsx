import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, LayoutDashboard, Images, CalendarClock, BarChart3, Settings, Users, Plus, X, Target, CheckCircle2, Download } from 'lucide-react';
import { useDataStore } from '../../store/dataStore';
import { useToast } from '../ui/Toast';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { assets, campaigns, teamMembers } = useDataStore();
  const { toast } = useToast();

  const commands = [
    // Navigation
    { section: 'Navigation', name: 'Go to Dashboard', icon: LayoutDashboard, action: () => navigate('/') },
    { section: 'Navigation', name: 'Go to Asset Library', icon: Images, action: () => navigate('/assets') },
    { section: 'Navigation', name: 'Go to Campaigns', icon: Target, action: () => navigate('/campaigns') },
    { section: 'Navigation', name: 'Go to Scheduler', icon: CalendarClock, action: () => navigate('/scheduler') },
    { section: 'Navigation', name: 'Go to Approvals', icon: CheckCircle2, action: () => navigate('/approvals') },
    { section: 'Navigation', name: 'Go to Analytics', icon: BarChart3, action: () => navigate('/analytics') },
    
    // Actions
    { section: 'Actions', name: 'Create Campaign', icon: Plus, action: () => navigate('/campaigns') },
    { section: 'Actions', name: 'Upload Asset', icon: Plus, action: () => navigate('/assets?upload=true') },
    { section: 'Actions', name: 'Invite Team Member', icon: Users, action: () => navigate('/team') },
    { section: 'Actions', name: 'Export Analytics Report', icon: Download, action: () => toast('Report generated and downloaded.', 'success', { label: 'Undo', onClick: () => toast('Export cancelled.', 'info') }) },
    { section: 'Actions', name: 'Workspace Settings', icon: Settings, action: () => navigate('/settings') },

    // Dynamic Assets
    ...assets.map(asset => ({
      section: 'Assets',
      name: asset.name,
      icon: Images,
      action: () => navigate('/assets')
    })),

    // Dynamic Campaigns
    ...campaigns.map(campaign => ({
      section: 'Campaigns',
      name: campaign.name,
      icon: Target,
      action: () => navigate('/campaigns')
    })),

    // Dynamic Team
    ...teamMembers.map(member => ({
      section: 'Team',
      name: `${member.name} (${member.role})`,
      icon: Users,
      action: () => navigate('/team')
    })),
  ];

  const filteredCommands = commands.filter(cmd =>  
    cmd.name.toLowerCase().includes(query.toLowerCase()) || 
    cmd.section.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter' && filteredCommands.length > 0) {
        e.preventDefault();
        filteredCommands[selectedIndex].action();
        onClose();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  // Handle global toggle shortcut (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/30 backdrop-blur-[4px]"
            onClick={onClose}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-premium-lg overflow-hidden border border-premium-border"
          >
            {/* Search Input */}
            <div className="flex items-center px-4 border-b border-premium-border">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => { setQuery(e.target.value); setSelectedIndex(0); }}
                placeholder="What do you need?"
                className="w-full h-14 px-4 bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none text-lg font-medium"
              />
              <button onClick={onClose} className="p-1 rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-[60vh] overflow-y-auto p-2 custom-scrollbar">
              {filteredCommands.length === 0 ? (
                <div className="py-12 text-center text-slate-500">
                  No results found for "<span className="text-slate-900 font-medium">{query}</span>"
                </div>
              ) : (
                <div className="flex flex-col">
                  {Array.from(new Set(filteredCommands.map(c => c.section))).map(section => {
                    const sectionCommands = filteredCommands.filter(cmd => cmd.section === section);
                    if (sectionCommands.length === 0) return null;
                    
                    return (
                      <div key={section} className="mb-4 last:mb-0">
                        <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                          {section}
                        </div>
                        {sectionCommands.map((cmd) => {
                          const globalIndex = filteredCommands.findIndex(c => c.name === cmd.name);
                          const isSelected = globalIndex === selectedIndex;
                          const Icon = cmd.icon;

                          return (
                            <div
                              key={cmd.name}
                              onMouseEnter={() => setSelectedIndex(globalIndex)}
                              onClick={() => { cmd.action(); onClose(); }}
                              className={`flex items-center px-3 py-2.5 mx-1 rounded-xl cursor-pointer transition-colors ${
                                isSelected ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <Icon className={`w-4 h-4 mr-3 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                              <span className="font-medium text-sm">{cmd.name}</span>
                              {isSelected && (
                                <span className="ml-auto text-xs font-medium text-indigo-400">Jump to</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            
            {/* Footer */}
            <div className="px-4 py-3 border-t border-premium-border bg-slate-50 flex items-center justify-between text-xs text-slate-500 font-medium">
              <div className="flex items-center space-x-4">
                <span className="flex items-center space-x-1"><kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-sm">↑</kbd><kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-sm">↓</kbd> <span>to navigate</span></span>
                <span className="flex items-center space-x-1"><kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-sm">↵</kbd> <span>to select</span></span>
              </div>
              <span className="flex items-center space-x-1"><kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-sm">esc</kbd> <span>to close</span></span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
