import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Image as ImageIcon, MessageSquare, Share2, Sparkles, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useToast } from '../ui/Toast';

interface CalendarGridProps {
  schedules: any[];
  onDateClick: (date: Date) => void;
  onPostClick: (schedule: any) => void;
  onDropPost: (scheduleId: string, newDate: Date) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({ schedules, onDateClick, onPostClick, onDropPost }) => {
  const { toast } = useToast();
  const [view, setView] = React.useState<'month' | 'week'>('month');
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Mock current month (June 2026 based on our prompt setting)
  const daysInMonth = Array.from({ length: 35 }, (_, i) => {
    const day = i - 0; // Offset for starting day (assume month starts on a Tuesday)
    const date = new Date(2026, 5, day); // Month is 0-indexed, so 5 is June
    const isCurrentMonth = day > 0 && day <= 30;
    const isToday = day === 16;
    
    // Mock recommended times on some days
    const hasRecommendation = isCurrentMonth && [17, 19, 23].includes(day);
    
    return { date, isCurrentMonth, isToday, dayNum: date.getDate(), hasRecommendation };
  });

  const displayedDays = view === 'month' ? daysInMonth : daysInMonth.slice(14, 21);

  const handleDragStart = (e: React.DragEvent, scheduleId: string) => {
    e.dataTransfer.setData('scheduleId', scheduleId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, date: Date) => {
    e.preventDefault();
    const scheduleId = e.dataTransfer.getData('scheduleId');
    if (scheduleId) {
      onDropPost(scheduleId, date);
    }
  };

  // Helper to determine post platform icon and styling
  const getPlatformData = (channelId?: string) => {
    const channel = (channelId || '').toLowerCase();
    if (channel.includes('linkedin')) return { icon: Share2, color: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 hover:border-blue-300' };
    if (channel.includes('instagram')) return { icon: ImageIcon, color: 'bg-pink-50 text-pink-700 border-pink-200 hover:bg-pink-100 hover:border-pink-300' };
    if (channel.includes('twitter')) return { icon: MessageSquare, color: 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100 hover:border-sky-300' };
    return { icon: Share2, color: 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300' };
  };

  return (
    <Card className="flex flex-col h-full rounded-none border-none shadow-none bg-transparent">
      
      {/* Calendar Header */}
      <div className="px-6 py-4 flex items-center justify-between mb-4 bg-white rounded-2xl border border-premium-border shadow-premium-sm sticky top-0 z-20">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-bold text-slate-900">June 2026</h2>
          <div className="flex items-center space-x-1 bg-slate-50 border border-slate-200 rounded-xl p-1 shadow-sm">
            <button onClick={() => toast('Previous month', 'info')} className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg text-slate-600 transition-all"><ChevronLeft size={16} /></button>
            <button onClick={() => toast('Switched to Today', 'info')} className="px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-white hover:shadow-sm rounded-lg transition-all">Today</button>
            <button onClick={() => toast('Next month', 'info')} className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg text-slate-600 transition-all"><ChevronRight size={16} /></button>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setView('month')} 
            className={`px-4 py-1.5 text-sm font-bold rounded-lg transition-colors ${view === 'month' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Month
          </button>
          <button 
            onClick={() => setView('week')} 
            className={`px-4 py-1.5 text-sm font-bold rounded-lg transition-colors ${view === 'week' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Week
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-2xl border border-premium-border shadow-premium-sm overflow-hidden flex flex-col">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-premium-border bg-slate-50/50">
          {daysOfWeek.map(day => (
            <div key={day} className="py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Grid Cells */}
        <div className={`grid grid-cols-7 flex-1 bg-slate-100 gap-[1px] ${view === 'week' ? 'grid-rows-1 min-h-[400px]' : ''}`}>
          {displayedDays.map((cell, idx) => {
            // Find schedules for this day
            const daySchedules = schedules.filter(s => {
              const sDate = new Date(s.startTime);
              return sDate.getDate() === cell.date.getDate() && sDate.getMonth() === cell.date.getMonth();
            });

            return (
              <div 
                key={idx} 
                onClick={() => onDateClick(cell.date)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, cell.date)}
                className={`bg-white p-2 flex flex-col transition-all cursor-pointer group relative ${!cell.isCurrentMonth ? 'bg-slate-50/50 opacity-60' : 'hover:bg-indigo-50/10'}`}
              >
                {cell.hasRecommendation && (
                  <div className="absolute top-2 right-2 text-purple-500 animate-pulse pointer-events-none" title="Optimal posting day">
                    <Sparkles size={12} />
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-2">
                  <span className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-bold ${
                    cell.isToday 
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 ring-2 ring-indigo-100' 
                      : !cell.isCurrentMonth 
                        ? 'text-slate-400' 
                        : 'text-slate-700 group-hover:bg-indigo-50 group-hover:text-indigo-600'
                  }`}>
                    {cell.dayNum}
                  </span>
                  
                  {/* Hover Add Button */}
                  <span className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-50 w-6 h-6 rounded flex items-center justify-center font-bold text-lg leading-none">+</span>
                </div>

                {/* Scheduled Posts Pills */}
                <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1.5 mt-1 pb-1">
                  {cell.hasRecommendation && daySchedules.length === 0 && (
                     <div className="px-2 py-1.5 border border-purple-100 border-dashed bg-purple-50/50 rounded-lg flex items-center space-x-1.5 text-[10px] font-semibold text-purple-600 mb-2">
                       <Clock size={10} className="shrink-0" />
                       <span className="truncate">Post at 2:00 PM</span>
                     </div>
                  )}

                  {daySchedules.map(schedule => {
                    const platform = getPlatformData(schedule.channelId);
                    const Icon = platform.icon;
                    return (
                      <motion.div
                        layoutId={schedule.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e as any, schedule.id)}
                        onClick={(e) => { e.stopPropagation(); onPostClick(schedule); }}
                        key={schedule.id}
                        className={`px-2.5 py-2 border rounded-xl flex flex-col gap-1 cursor-grab active:cursor-grabbing shadow-sm transition-all ${platform.color}`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1.5">
                            <Icon size={12} className="shrink-0 opacity-70" />
                            <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                              {schedule.status || 'Draft'}
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold opacity-70">
                            {new Date(schedule.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <span className="text-xs font-semibold truncate text-slate-900 leading-tight">
                          {schedule.name || 'Untitled Post'}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};
