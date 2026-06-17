import React from 'react';
import { type Campaign } from '../../services/campaignService';
import { Calendar, Target, Clock, AlertCircle } from 'lucide-react';

interface CampaignListViewProps {
  campaigns: Campaign[];
}

export const CampaignListView: React.FC<CampaignListViewProps> = ({ campaigns }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Planning': return 'bg-amber-100 text-amber-800';
      case 'In Production': return 'bg-blue-100 text-blue-800';
      case 'Active': return 'bg-emerald-100 text-emerald-800';
      case 'Completed': return 'bg-slate-100 text-slate-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Planning': return <Clock size={14} className="mr-1.5" />;
      case 'In Production': return <AlertCircle size={14} className="mr-1.5" />;
      case 'Active': return <Target size={14} className="mr-1.5" />;
      default: return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-premium-border shadow-premium-sm overflow-hidden flex flex-col h-full">
      <div className="overflow-x-auto flex-1 custom-scrollbar">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50 sticky top-0 z-10 shadow-sm">
            <tr>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                Campaign Name
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                Progress
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                Budget / Spend
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                Timeline
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {campaigns.map((campaign) => {
              const progress = Math.min(100, Math.round((campaign.spend / campaign.budget) * 100)) || 0;
              return (
              <tr key={campaign.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg shrink-0">
                      {campaign.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-semibold text-slate-900">{campaign.name}</div>
                      <div className="text-xs text-slate-500">ID: {campaign.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(campaign.status)}`}>
                    {getStatusIcon(campaign.status)}
                    {campaign.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <div className="w-full max-w-[120px] bg-slate-200 rounded-full h-2 overflow-hidden flex-1">
                      <div 
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-medium text-slate-600 w-8">{progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-900">${campaign.spend.toLocaleString()}</span>
                    <span className="text-xs text-slate-500">of ${campaign.budget.toLocaleString()}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-slate-600">
                    <Calendar size={14} className="mr-2 text-slate-400" />
                    <span>
                      {new Date(campaign.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} 
                      {' - '}
                      {new Date(campaign.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </td>
              </tr>
            )})}
            {campaigns.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">
                  No campaigns found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
