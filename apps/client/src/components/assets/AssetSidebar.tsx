import React from 'react';
import { Folder, FolderOpen, Image, FileText, Video, Hash, Plus, Database, Archive, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

interface AssetSidebarProps {
  activeFolder?: string;
  onSelectFolder?: (folder: string) => void;
}

export const AssetSidebar: React.FC<AssetSidebarProps> = ({ activeFolder = 'All Assets', onSelectFolder }) => {
  const { toast } = useToast();
  const folders = [
    { name: 'All Assets', icon: FolderOpen },
    { name: 'Brand Kit', icon: Folder },
    { name: 'Q3 Campaigns', icon: Folder },
    { name: 'Product Shots', icon: Folder },
    { name: 'Raw Media', icon: Folder },
  ];

  const types = [
    { name: 'Images', icon: Image },
    { name: 'Videos', icon: Video },
    { name: 'Documents', icon: FileText },
  ];

  const tags = ['Social', 'Email', 'Webinar', 'Approved', 'Draft'];

  return (
    <div className="w-64 shrink-0 flex flex-col h-full bg-slate-50/50 border-r border-premium-border p-4 space-y-8 rounded-l-2xl">
      {/* Folders */}
      <div>
        <div className="flex items-center justify-between mb-3 px-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Folders</h3>
          <button onClick={() => toast('Creating folder...', 'info')} className="text-slate-400 hover:text-indigo-600 transition-colors">
            <Plus size={14} />
          </button>
        </div>
        <ul className="space-y-0.5">
          {folders.map((folder) => {
            const isActive = activeFolder === folder.name;
            return (
              <li key={folder.name}>
                <button
                  onClick={() => onSelectFolder?.(folder.name)}
                  className={`w-full flex items-center space-x-2.5 px-2 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <folder.icon size={16} className={isActive ? 'text-indigo-500' : 'text-slate-400'} />
                  <span>{folder.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* File Types */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">File Types</h3>
        <ul className="space-y-0.5">
          {types.map((type) => (
            <li key={type.name}>
              <button onClick={() => toast(`Filtering by ${type.name}`, 'info')} className="w-full flex items-center space-x-2.5 px-2 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 transition-colors">
                <type.icon size={16} className="text-slate-400" />
                <span>{type.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div>
        <div className="flex items-center justify-between mb-3 px-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tags</h3>
          <button onClick={() => toast('Creating tag...', 'info')} className="text-slate-400 hover:text-indigo-600 transition-colors">
            <Plus size={14} />
          </button>
        </div>
        <div className="flex flex-wrap gap-2 px-2">
          {tags.map((tag) => (
            <button onClick={() => toast(`Filtering by ${tag} tag`, 'info')} key={tag} className="flex items-center space-x-1 px-2.5 py-1 bg-white border border-slate-200 rounded-md text-xs font-medium text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-all shadow-sm">
              <Hash size={10} className="text-slate-400" />
              <span>{tag}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Storage Dashboard */}
      <div className="mt-auto pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center text-slate-700">
            <Database size={16} className="mr-2 text-indigo-500" />
            <h3 className="text-sm font-bold">Storage</h3>
          </div>
          <span className="text-xs font-bold text-slate-500">84%</span>
        </div>
        
        <div className="px-2 space-y-4">
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[84%] rounded-full" />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 flex items-center"><Database size={12} className="mr-1.5 text-indigo-400" /> Used</span>
              <span className="font-bold text-slate-700">840 GB</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 flex items-center"><Archive size={12} className="mr-1.5 text-slate-400" /> Cold Storage</span>
              <span className="font-bold text-slate-700">120 GB</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 flex items-center"><Folder size={12} className="mr-1.5 text-amber-400" /> Archived</span>
              <span className="font-bold text-slate-700">35 Assets</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 flex items-center"><Clock size={12} className="mr-1.5 text-rose-400" /> Expiring Soon</span>
              <span className="font-bold text-rose-600">12 Assets</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
