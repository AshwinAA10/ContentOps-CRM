import React from 'react';
import { Check, X, Eye } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../ui/Toast';
import { useDataStore } from '../../store/dataStore';

export const ApprovalQueue: React.FC = () => {
  const approvals = useDataStore(state => state.approvals).filter(a => a.status === 'Pending');
  const updateApproval = useDataStore(state => state.updateApproval);
  const navigate = useNavigate();
  const { toast } = useToast();

  return (
    <Card className="flex flex-col h-full">
      <div className="p-5 border-b border-premium-border flex justify-between items-center bg-slate-50/50">
        <h3 className="font-semibold text-slate-900 text-sm">Approval Queue</h3>
        <Badge variant="warning">{approvals.length} waiting</Badge>
      </div>
      
      <div className="flex-1 p-4 custom-scrollbar overflow-y-auto bg-slate-50/30">
        <div className="flex flex-col space-y-3">
          {approvals.map(item => (
            <div key={item.id} className="bg-white border border-slate-200 shadow-sm rounded-xl p-4 transition-all hover:shadow-md">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-sm font-semibold text-slate-900 leading-tight">{item.title}</h4>
                <Badge variant="neutral" className="shrink-0 ml-2">{item.platform}</Badge>
              </div>
              <p className="text-xs text-slate-500 font-medium mb-4">
                Submitted by <span className="text-slate-700 font-semibold">{item.requester.name}</span>
              </p>
              
              <div className="flex items-center space-x-2">
                <button onClick={() => { updateApproval(item.id, { status: 'Approved' }); toast('Asset approved', 'success'); }} className="flex-1 flex items-center justify-center space-x-1.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-lg transition-colors border border-emerald-200">
                  <Check size={14} />
                  <span>Approve</span>
                </button>
                <button onClick={() => { updateApproval(item.id, { status: 'Changes Requested' }); toast('Asset rejected', 'info'); }} className="flex-1 flex items-center justify-center space-x-1.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-lg transition-colors border border-rose-200">
                  <X size={14} />
                  <span>Reject</span>
                </button>
                <button onClick={() => navigate('/approvals')} className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors border border-slate-200" title="Review Context">
                  <Eye size={14} />
                </button>
              </div>
            </div>
          ))}
          {approvals.length === 0 && (
            <div className="py-8 text-center text-slate-500 text-sm font-medium">
              Queue is empty. Great job!
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
