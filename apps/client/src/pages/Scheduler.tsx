import React, { useEffect, useState } from 'react';
import { schedulerService } from '../services/schedulerService';
import { CalendarGrid } from '../components/scheduler/CalendarGrid';
import { ComposerPane } from '../components/scheduler/ComposerPane';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Share2, MessageSquare, Image as ImageIcon, Layers } from 'lucide-react';

type PlatformView = 'all' | 'linkedin' | 'twitter' | 'instagram';

export const Scheduler: React.FC = () => {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<PlatformView>('all');
  
  // Composer state
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const data = await schedulerService.getAll();
      setSchedules(data);
    } catch (error) {
      console.error('Failed to fetch schedules:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  const handlePostClick = (schedule: any) => {
    setSelectedDate(new Date(schedule.startTime));
  };

  const handleDropPost = async (scheduleId: string, newDate: Date) => {
    // Optimistically update UI
    setSchedules(prev => prev.map(s => {
      if (s.id === scheduleId) {
        const origDate = new Date(s.startTime);
        newDate.setHours(origDate.getHours(), origDate.getMinutes());
        return { ...s, startTime: newDate.toISOString() };
      }
      return s;
    }));
  };

  const handleSaveComposer = async (data: any) => {
    fetchSchedules();
  };

  // Filter schedules based on active tab
  const filteredSchedules = schedules.filter(s => {
    if (activeTab === 'all') return true;
    return (s.channelId || '').toLowerCase().includes(activeTab);
  });

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-slate-50/30 rounded-2xl border border-premium-border shadow-premium-sm">
      
      {/* Main Content - Left Pane */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header & Tabs */}
        <div className="p-6 pb-0 shrink-0">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Content Calendar</h1>
              <p className="text-sm text-slate-500 mt-1">Plan, schedule, and organize your cross-platform content</p>
            </div>
            <Button
              variant="primary"
              onClick={() => setSelectedDate(new Date())}
            >
              New Post
            </Button>
          </div>

          {/* Platform Tabs */}
          <div className="flex items-center space-x-2 border-b border-premium-border mb-6">
            <button 
              onClick={() => setActiveTab('all')}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'all' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
            >
              <Layers size={16} />
              <span>All Platforms</span>
            </button>
            <button 
              onClick={() => setActiveTab('linkedin')}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'linkedin' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
            >
              <Share2 size={16} />
              <span>LinkedIn</span>
            </button>
            <button 
              onClick={() => setActiveTab('twitter')}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'twitter' ? 'border-sky-600 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
            >
              <MessageSquare size={16} />
              <span>Twitter</span>
            </button>
            <button 
              onClick={() => setActiveTab('instagram')}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'instagram' ? 'border-pink-600 text-pink-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
            >
              <ImageIcon size={16} />
              <span>Instagram</span>
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-0">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <CalendarGrid 
                schedules={filteredSchedules} 
                onDateClick={handleDateClick}
                onPostClick={handlePostClick}
                onDropPost={handleDropPost}
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Composer Pane - Right Split */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedDate ? 'composer' : 'upcoming'}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <ComposerPane 
            selectedDate={selectedDate}
            onClearSelection={() => setSelectedDate(null)}
            onSave={handleSaveComposer}
          />
        </motion.div>
      </AnimatePresence>

    </div>
  );
};