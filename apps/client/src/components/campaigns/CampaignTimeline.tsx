import React from 'react';
import { motion } from 'framer-motion';
import type { Campaign } from '../../services/campaignService';
import { Card } from '../ui/Card';

interface CampaignTimelineProps {
  campaigns: Campaign[];
}

export const CampaignTimeline: React.FC<CampaignTimelineProps> = ({ campaigns }) => {
  // Mock timeline range (May to Aug 2026)
  const months = ['May', 'Jun', 'Jul', 'Aug'];
  const timelineStart = new Date('2026-05-01').getTime();
  const timelineEnd = new Date('2026-08-31').getTime();
  const totalDuration = timelineEnd - timelineStart;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Planning': return 'bg-slate-400';
      case 'In Production': return 'bg-amber-400';
      case 'Review': return 'bg-purple-400';
      case 'Active': return 'bg-emerald-400';
      case 'Completed': return 'bg-blue-400';
      default: return 'bg-slate-400';
    }
  };

  return (
    <Card className="flex flex-col h-full bg-white overflow-hidden p-0 border-premium-border">
      {/* Timeline Header */}
      <div className="flex border-b border-premium-border bg-slate-50/50 sticky top-0 z-10">
        <div className="w-64 shrink-0 p-4 border-r border-premium-border font-bold text-sm text-slate-700 flex items-center">
          Campaign
        </div>
        <div className="flex-1 flex">
          {months.map((month) => (
            <div key={month} className="flex-1 p-4 text-center border-r border-slate-200 last:border-0 font-bold text-xs text-slate-500 uppercase tracking-wider">
              {month} 2026
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Rows */}
      <div className="flex-1 overflow-y-auto custom-scrollbar relative">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 flex pl-64 pointer-events-none">
          {months.map((month) => (
            <div key={month} className="flex-1 border-r border-slate-100 last:border-0" />
          ))}
        </div>

        {campaigns.map((campaign, idx) => {
          const start = new Date(campaign.startDate).getTime();
          const end = new Date(campaign.endDate).getTime();
          
          // Calculate positions (percentages)
          const leftPos = Math.max(0, ((start - timelineStart) / totalDuration) * 100);
          const width = Math.min(100 - leftPos, ((end - start) / totalDuration) * 100);

          return (
            <div key={campaign.id} className="flex border-b border-slate-100 hover:bg-slate-50/50 transition-colors group">
              {/* Campaign Meta */}
              <div className="w-64 shrink-0 p-4 border-r border-premium-border bg-white group-hover:bg-slate-50/50 transition-colors z-10">
                <h4 className="font-bold text-sm text-slate-900 truncate">{campaign.name}</h4>
                <p className="text-xs text-slate-500 mt-1">{campaign.assetsCount} Assets • {campaign.platform}</p>
              </div>

              {/* Gantt Bar Area */}
              <div className="flex-1 relative p-4 flex items-center">
                <motion.div 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: `${width}%`, opacity: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`absolute h-8 rounded-lg shadow-sm flex items-center px-3 cursor-pointer hover:brightness-110 transition-all ${getStatusColor(campaign.status)}`}
                  style={{ left: `${leftPos}%` }}
                >
                  <span className="text-xs font-bold text-white truncate drop-shadow-sm">
                    {campaign.status}
                  </span>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
