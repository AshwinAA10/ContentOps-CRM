import React from 'react';
import { motion } from 'framer-motion';
import { MoreHorizontal, Calendar as CalendarIcon, Link2 } from 'lucide-react';
import type { Campaign } from '../../services/campaignService';
import { useToast } from '../ui/Toast';

interface CampaignCardProps {
  campaign: Campaign;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign }) => {
  const { toast } = useToast();
  const spendPercentage = Math.min(100, Math.round((campaign.spend / campaign.budget) * 100)) || 0;
  
  // Status color mapping for the subtle top bar
  const getStatusColor = () => {
    switch (campaign.status) {
      case 'Planning': return 'bg-slate-300';
      case 'In Production': return 'bg-amber-400';
      case 'Review': return 'bg-purple-400';
      case 'Active': return 'bg-emerald-400';
      case 'Completed': return 'bg-blue-400';
      default: return 'bg-slate-300';
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl border border-premium-border shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group cursor-grab active:cursor-grabbing"
    >
      {/* Top Status Bar */}
      <div className={`h-1 w-full ${getStatusColor()}`} />

      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-3">
          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 rounded-md">
            {campaign.platform}
          </span>
          <button onClick={(e) => { e.stopPropagation(); toast('Campaign options menu', 'info'); }} className="text-slate-400 hover:text-slate-700 transition-colors opacity-0 group-hover:opacity-100">
            <MoreHorizontal size={16} />
          </button>
        </div>

        <h3 className="font-bold text-slate-900 leading-tight mb-2">{campaign.name}</h3>
        
        <div className="flex items-center text-xs font-medium text-slate-500 mb-4">
          <CalendarIcon size={12} className="mr-1.5 opacity-70" />
          {new Date(campaign.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - {new Date(campaign.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </div>

        {/* Mini Budget Bar */}
        <div className="mt-auto pt-4 border-t border-slate-100">
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span className="text-slate-500">Budget Spent</span>
            <span className={spendPercentage > 90 ? 'text-rose-600 font-bold' : 'text-slate-700'}>
              ${(campaign.spend / 1000).toFixed(1)}k / ${(campaign.budget / 1000).toFixed(1)}k
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${spendPercentage > 90 ? 'bg-rose-500' : spendPercentage > 75 ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: `${spendPercentage}%` }}
            />
          </div>
        </div>

        {/* Footer Indicators */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-1.5 text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer bg-slate-50 hover:bg-indigo-50 px-2 py-1 rounded-md">
            <Link2 size={12} />
            <span className="text-xs font-bold">{campaign.assetsCount} Assets</span>
          </div>
          
          {/* Team Avatars Cluster */}
          <div className="flex -space-x-2">
            {campaign.team.slice(0, 3).map((initial, i) => (
              <div key={i} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[9px] font-bold text-slate-600 shadow-sm">
                {initial}
              </div>
            ))}
            {campaign.team.length > 3 && (
              <div className="w-6 h-6 rounded-full bg-slate-50 border-2 border-white flex items-center justify-center text-[9px] font-bold text-slate-500 shadow-sm">
                +{campaign.team.length - 3}
              </div>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  );
};
