import React from 'react';
import { CampaignCard } from './CampaignCard';
import type { Campaign } from '../../services/campaignService';

interface CampaignBoardProps {
  campaigns: Campaign[];
}

const COLUMNS: Array<{ id: Campaign['status']; label: string; color: string }> = [
  { id: 'Planning', label: 'Planning', color: 'bg-slate-200 text-slate-700' },
  { id: 'In Production', label: 'In Production', color: 'bg-amber-100 text-amber-700' },
  { id: 'Review', label: 'Review', color: 'bg-purple-100 text-purple-700' },
  { id: 'Active', label: 'Active', color: 'bg-emerald-100 text-emerald-700' },
  { id: 'Completed', label: 'Completed', color: 'bg-blue-100 text-blue-700' },
];

export const CampaignBoard: React.FC<CampaignBoardProps> = ({ campaigns }) => {
  return (
    <div className="flex h-full gap-6 overflow-x-auto custom-scrollbar pb-4">
      {COLUMNS.map(column => {
        const columnCampaigns = campaigns.filter(c => c.status === column.id);
        
        return (
          <div key={column.id} className="flex flex-col w-[320px] shrink-0">
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-slate-900">{column.label}</h3>
                <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${column.color}`}>
                  {columnCampaigns.length}
                </span>
              </div>
            </div>

            {/* Column Drop Zone */}
            <div className="flex-1 bg-slate-50/50 rounded-2xl p-3 border border-premium-border border-dashed flex flex-col gap-4 overflow-y-auto custom-scrollbar">
              {columnCampaigns.map(campaign => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
              {columnCampaigns.length === 0 && (
                <div className="flex-1 flex items-center justify-center text-sm font-medium text-slate-400">
                  Drop campaigns here
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
