import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Search, Bell, Plus, Sparkles, ChevronRight, User, Settings, LogOut, Video, FileText, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

interface HeaderProps {
  onLogout: () => void;
  onOpenCommandPalette: () => void;
  onOpenCopilot: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogout, onOpenCommandPalette, onOpenCopilot }) => {
  const { user } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [activeMenu, setActiveMenu] = useState<'create' | 'notifications' | 'profile' | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Simple breadcrumb logic based on route path
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const breadcrumbs = ['Workspace', ...pathSegments.map(s => s.charAt(0).toUpperCase() + s.slice(1))];

  return (
    <header className="h-16 bg-premium-bg border-b border-premium-border flex items-center justify-between px-6 shrink-0 sticky top-0 z-30">
      
      {/* Left: Breadcrumbs & Search Trigger */}
      <div className="flex items-center space-x-6 flex-1">
        {/* Breadcrumbs */}
        <div className="flex items-center text-sm font-medium text-slate-500">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index === 0 ? (
                <Link to="/" className="hover:text-indigo-600 transition-colors">
                  {crumb}
                </Link>
              ) : (
                <span className={index === breadcrumbs.length - 1 ? 'text-slate-900 font-semibold' : ''}>
                  {crumb}
                </span>
              )}
              {index < breadcrumbs.length - 1 && (
                <ChevronRight size={14} className="mx-2 text-slate-400" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Global Search / Command Palette Trigger */}
        <button 
          onClick={onOpenCommandPalette}
          className="flex items-center space-x-3 px-4 py-1.5 bg-white border border-premium-border hover:border-slate-300 rounded-lg text-slate-500 shadow-premium-inner transition-colors group w-64"
        >
          <Search size={14} className="text-slate-400 group-hover:text-slate-600" />
          <span className="text-xs font-medium flex-1 text-left">Search or jump to...</span>
          <div className="flex items-center space-x-1">
            <kbd className="font-sans text-[10px] font-semibold bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5 text-slate-500">⌘</kbd>
            <kbd className="font-sans text-[10px] font-semibold bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5 text-slate-500">K</kbd>
          </div>
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center space-x-3" ref={headerRef}>
        <Button size="sm" variant="ai" leftIcon={<Sparkles size={14} />} onClick={onOpenCopilot}>
          Ask AI
        </Button>
        
        {/* Create Dropdown */}
        <div className="relative">
          <Button 
            size="sm" 
            variant="primary" 
            leftIcon={<Plus size={14} />} 
            onClick={() => setActiveMenu(activeMenu === 'create' ? null : 'create')}
          >
            Create
          </Button>
          
          {activeMenu === 'create' && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-premium-lg border border-premium-border py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-3 pb-2 mb-2 border-b border-premium-border text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Create New
              </div>
              <button 
                className="w-full px-4 py-2 text-left flex items-center space-x-3 hover:bg-slate-50 transition-colors"
                onClick={() => { setActiveMenu(null); navigate('/campaigns'); }}
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <FileText size={16} />
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-700">Campaign</div>
                  <div className="text-xs text-slate-500">Plan a new initiative</div>
                </div>
              </button>
              <button 
                className="w-full px-4 py-2 text-left flex items-center space-x-3 hover:bg-slate-50 transition-colors"
                onClick={() => { setActiveMenu(null); navigate('/assets?upload=true'); }}
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Video size={16} />
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-700">Asset</div>
                  <div className="text-xs text-slate-500">Upload media files</div>
                </div>
              </button>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-premium-border mx-1" />

        {/* Notifications Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setActiveMenu(activeMenu === 'notifications' ? null : 'notifications')}
            className={`p-2 rounded-xl transition-colors relative ${activeMenu === 'notifications' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'}`}
          >
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
          </button>

          {activeMenu === 'notifications' && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-premium-lg border border-premium-border py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between px-4 pb-2 mb-2 border-b border-premium-border">
                <span className="font-semibold text-slate-700">Notifications</span>
                <button onClick={() => { setActiveMenu(null); toast('All notifications marked as read', 'success'); }} className="text-xs text-indigo-600 font-medium hover:text-indigo-700">Mark all read</button>
              </div>
              <div className="max-h-80 overflow-y-auto custom-scrollbar">
                <div onClick={() => { setActiveMenu(null); navigate('/campaigns'); }} className="px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0">
                  <div className="flex items-start space-x-3">
                    <div className="mt-1 bg-rose-100 text-rose-600 p-1.5 rounded-full shrink-0">
                      <CheckCircle2 size={14} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-700 font-medium leading-tight">Campaign "Q4 Launch" needs review</p>
                      <p className="text-xs text-slate-500 mt-1">2 hours ago</p>
                    </div>
                  </div>
                </div>
                <div onClick={() => { setActiveMenu(null); navigate('/assets'); }} className="px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0 opacity-60">
                  <div className="flex items-start space-x-3">
                    <div className="mt-1 bg-emerald-100 text-emerald-600 p-1.5 rounded-full shrink-0">
                      <Video size={14} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-700 font-medium leading-tight">Asset "Product Demo" was approved</p>
                      <p className="text-xs text-slate-500 mt-1">Yesterday</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-4 pt-2 mt-2 border-t border-premium-border text-center">
                {/* <button onClick={() => { setActiveMenu(null); navigate('/notifications'); }} className="text-xs text-slate-500 hover:text-slate-700 font-medium">View all notifications</button> */}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setActiveMenu(activeMenu === 'profile' ? null : 'profile')} 
            className="ml-2 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 border border-indigo-200 flex items-center justify-center font-bold text-indigo-700 text-xs shadow-sm overflow-hidden hover:opacity-80 transition-opacity"
          >
            {user?.firstName ? `${user.firstName[0]}${user.lastName?.[0] || ''}` : <User size={14} />}
          </button>

          {activeMenu === 'profile' && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-premium-lg border border-premium-border py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-2 border-b border-premium-border mb-2">
                <p className="text-sm font-bold text-slate-800">{user?.firstName || 'User'} {user?.lastName || ''}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email || 'user@example.com'}</p>
              </div>
              
              <button 
                onClick={() => { setActiveMenu(null); navigate('/settings'); }}
                className="w-full px-4 py-2 text-left text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors flex items-center"
              >
                <Settings size={14} className="mr-2 text-slate-400" />
                Account Settings
              </button>
              
              <div className="h-px bg-premium-border my-2" />
              
              <button 
                onClick={onLogout}
                className="w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 transition-colors flex items-center"
              >
                <LogOut size={14} className="mr-2" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};