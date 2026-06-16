import React from 'react';
import { Calendar, Image, MessageSquare, Share2, Globe } from 'lucide-react';

const schedule = [
  { id: 1, time: '10:00 AM', platform: 'Instagram', title: 'Product Launch Carousel', status: 'scheduled', icon: Image, color: 'text-pink-600 bg-pink-50' },
  { id: 2, time: '1:30 PM', platform: 'LinkedIn', title: 'CEO Thought Leadership', status: 'pending', icon: Share2, color: 'text-blue-600 bg-blue-50' },
  { id: 3, time: '4:00 PM', platform: 'Twitter', title: 'Feature Announcement', status: 'draft', icon: MessageSquare, color: 'text-sky-500 bg-sky-50' },
];

export const UpcomingSchedule: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Calendar size={20} className="text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Today's Schedule</h2>
        </div>
      </div>

      <div className="relative border-l-2 border-slate-100 ml-3 space-y-6">
        {schedule.map((item, index) => (
          <div key={item.id} className="relative pl-6">
            {/* Timeline node */}
            <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white ${
              item.status === 'scheduled' ? 'bg-indigo-500' : 
              item.status === 'pending' ? 'bg-amber-400' : 'bg-slate-300'
            }`} />
            
            <div className="flex flex-col space-y-1">
              <span className="text-xs font-semibold text-slate-500">{item.time}</span>
              <div className="group border border-slate-100 rounded-xl p-3 hover:border-indigo-100 hover:shadow-sm transition-all cursor-pointer bg-slate-50/50 hover:bg-white flex items-center space-x-3">
                <div className={`p-2 rounded-lg shrink-0 ${item.color}`}>
                  <item.icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-slate-900 truncate">{item.title}</h4>
                  <p className="text-xs text-slate-500 truncate">{item.platform}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
