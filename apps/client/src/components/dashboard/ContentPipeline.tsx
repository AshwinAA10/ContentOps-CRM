import React from 'react';
import { MoreHorizontal } from 'lucide-react';

const pipelineStages = [
  { name: 'Draft', count: 12, color: 'bg-slate-100 text-slate-700', border: 'border-slate-200' },
  { name: 'Review', count: 5, color: 'bg-amber-100 text-amber-700', border: 'border-amber-200' },
  { name: 'Approved', count: 8, color: 'bg-emerald-100 text-emerald-700', border: 'border-emerald-200' },
  { name: 'Scheduled', count: 15, color: 'bg-blue-100 text-blue-700', border: 'border-blue-200' },
];

export const ContentPipeline: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Content Pipeline</h2>
          <p className="text-sm text-slate-500">Asset volume by stage</p>
        </div>
        <button className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {pipelineStages.map((stage) => (
          <div key={stage.name} className={`rounded-xl p-4 border ${stage.border} flex flex-col items-center justify-center text-center hover:shadow-sm transition-shadow cursor-pointer bg-slate-50/50 hover:bg-white`}>
            <div className={`text-3xl font-bold tracking-tight mb-1 ${stage.color.split(' ')[1]}`}>
              {stage.count}
            </div>
            <div className={`text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${stage.color}`}>
              {stage.name}
            </div>
          </div>
        ))}
      </div>
      
      {/* Mock Kanban preview */}
      <div className="mt-6 space-y-3">
        <h3 className="text-sm font-medium text-slate-900">Requires Attention</h3>
        <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors cursor-pointer group">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center shrink-0 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop" alt="Thumbnail" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">Q3 Campaign Launch Video</p>
              <p className="text-xs text-slate-500">Awaiting your approval • Marketing Team</p>
            </div>
          </div>
          <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-amber-100 text-amber-700">Review</span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors cursor-pointer group">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center shrink-0">
               <span className="text-slate-400 font-bold text-xs">IMG</span>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">Black Friday Banner V2</p>
              <p className="text-xs text-slate-500">Draft • Assigned to Sarah</p>
            </div>
          </div>
          <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-700">Draft</span>
        </div>
      </div>
    </div>
  );
};
