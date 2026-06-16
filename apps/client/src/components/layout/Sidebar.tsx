import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { LayoutDashboard, Images, CalendarClock, BarChart3, Users, Settings, Building2, CheckCircle2, ChevronDown, Database, Target, Wand2, Beaker, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../ui/Toast';

export const Sidebar: React.FC = () => {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'ADMIN';
  const [isWorkspaceMenuOpen, setIsWorkspaceMenuOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const navGroups = [
    {
      title: 'Workspace',
      items: [
        { name: 'Dashboard', to: '/', icon: LayoutDashboard },
        { name: 'Asset Library', to: '/assets', icon: Images },
        { name: 'Campaigns', to: '/campaigns', icon: Target },
        { name: 'AI Repurposer', to: '/repurpose', icon: Wand2 },
        { name: 'Scheduler', to: '/scheduler', icon: CalendarClock },
        { name: 'Approvals', to: '/approvals', icon: CheckCircle2 },
      ]
    },
    {
      title: 'Performance',
      items: [
        { name: 'Analytics', to: '/analytics', icon: BarChart3 },
        { name: 'A/B Testing', to: '/ab-testing', icon: Beaker },
        { name: 'Predictions', to: '/predictions', icon: Sparkles },
      ]
    },
    ...(isAdmin ? [{
      title: 'Administration',
      items: [
        { name: 'Agencies', to: '/agencies', icon: Building2 },
        { name: 'Team', to: '/team', icon: Users },
        { name: 'Settings', to: '/settings', icon: Settings }
      ]
    }] : [])
  ];

  return (
    <aside className="w-[260px] h-full bg-slate-950 border-r border-slate-900 flex flex-col shrink-0 text-slate-300">
      
      {/* Workspace Switcher */}
      <div className="relative h-16 flex items-center px-4 border-b border-slate-900/50 shrink-0">
        <button 
          onClick={() => setIsWorkspaceMenuOpen(!isWorkspaceMenuOpen)}
          className="w-full flex items-center justify-between p-2 hover:bg-slate-900 rounded-xl transition-colors group"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
              <span className="leading-none">Ac</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-white leading-tight">Acme Corp</p>
              <p className="text-xs font-medium text-slate-500 group-hover:text-slate-400 transition-colors">Pro Plan</p>
            </div>
          </div>
          <ChevronDown size={14} className={`text-slate-500 group-hover:text-slate-300 transition-transform ${isWorkspaceMenuOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isWorkspaceMenuOpen && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setIsWorkspaceMenuOpen(false)} 
              />
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.15 }}
                className="absolute top-16 left-4 right-4 bg-slate-900 border border-slate-800 rounded-xl shadow-xl z-50 py-2"
              >
                <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Your Workspaces</div>
                <button 
                  onClick={() => { setIsWorkspaceMenuOpen(false); toast('Switched to Acme Corp', 'success'); }}
                  className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-between"
                >
                  <span className="font-medium">Acme Corp</span>
                  <CheckCircle2 size={14} className="text-indigo-500" />
                </button>
                <button 
                  onClick={() => { setIsWorkspaceMenuOpen(false); toast('Switched to Globex', 'success'); }}
                  className="w-full text-left px-4 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-between"
                >
                  <span className="font-medium">Globex Inc</span>
                </button>
                <div className="my-1 border-t border-slate-800" />
                <button 
                  onClick={() => { setIsWorkspaceMenuOpen(false); navigate('/agencies'); }}
                  className="w-full text-left px-4 py-2 text-sm text-indigo-400 hover:bg-slate-800 hover:text-indigo-300 transition-colors flex items-center"
                >
                  <Building2 size={14} className="mr-2" />
                  Manage Workspaces
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar flex flex-col space-y-8">
        {navGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-3">{group.title}</h3>
            <div className="flex flex-col space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) => `
                    relative flex items-center px-3 py-2.5 rounded-xl transition-all duration-200 group
                    ${isActive 
                      ? 'bg-slate-900/80 text-white font-medium shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] border border-slate-800' 
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent'}
                  `}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.div 
                          layoutId="active-nav-indicator"
                          className="absolute left-0 w-1 h-6 bg-indigo-500 rounded-r-full shadow-[0_0_8px_rgba(99,102,241,0.6)]"
                        />
                      )}
                      <item.icon size={18} className={`shrink-0 ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300 transition-colors'}`} strokeWidth={isActive ? 2.5 : 2} />
                      <span className="ml-3 text-sm font-medium">{item.name}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Storage Indicator */}
      <div 
        className="px-6 py-5 border-t border-slate-900 shrink-0 bg-slate-950/50 backdrop-blur-sm cursor-pointer hover:bg-slate-900/80 transition-colors"
        onClick={() => {
          toast('Storage limits reached? Contact support to upgrade.', 'info');
          navigate('/settings');
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2 text-slate-400">
            <Database size={14} />
            <span className="text-xs font-semibold">Storage</span>
          </div>
          <span className="text-xs font-medium text-slate-300">84%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden shadow-inner">
          <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[84%] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
        </div>
        <p className="text-[10px] text-slate-500 mt-2 font-medium">84GB of 100GB used</p>
      </div>

    </aside>
  );
};