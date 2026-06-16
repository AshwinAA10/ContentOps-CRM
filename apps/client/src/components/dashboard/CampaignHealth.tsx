import React from 'react';
import { Target, TrendingUp, Users } from 'lucide-react';
import { Card } from '../ui/Card';

export const CampaignHealth: React.FC = () => {
  const campaigns = [
    { id: 1, name: 'Q3 Enterprise Push', progress: 75, reach: '1.2M', conversions: '840' },
    { id: 2, name: 'Product Update: Security', progress: 40, reach: '450K', conversions: '210' },
    { id: 3, name: 'Webinar: Content Ops at Scale', progress: 90, reach: '2.1M', conversions: '1,400' },
  ];

  return (
    <Card className="flex flex-col h-full">
      <div className="p-5 border-b border-premium-border bg-slate-50/50">
        <h3 className="font-semibold text-slate-900 text-sm">Campaign Health</h3>
      </div>
      
      <div className="flex-1 p-5 space-y-5">
        {campaigns.map(campaign => (
          <div key={campaign.id} className="space-y-3">
            <div className="flex justify-between items-start">
              <h4 className="font-semibold text-sm text-slate-900">{campaign.name}</h4>
              <span className="text-xs font-bold text-slate-500">{campaign.progress}%</span>
            </div>
            
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 rounded-full transition-all duration-1000" 
                style={{ width: `${campaign.progress}%` }} 
              />
            </div>
            
            <div className="flex space-x-6 text-xs font-medium text-slate-500">
              <div className="flex items-center space-x-1.5">
                <Users size={14} className="text-slate-400" />
                <span>{campaign.reach} Reach</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Target size={14} className="text-slate-400" />
                <span>{campaign.conversions} Conversions</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
