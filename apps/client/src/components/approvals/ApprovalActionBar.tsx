import React from 'react';
import { Button } from '../ui/Button';
import { Check, X, MessageSquareWarning } from 'lucide-react';
import type { ApprovalRequest } from '../../services/approvalService';

interface ApprovalActionBarProps {
  request: ApprovalRequest | null;
  onApprove: () => void;
  onRequestChanges: () => void;
  onReject: () => void;
}

export const ApprovalActionBar: React.FC<ApprovalActionBarProps> = ({ request, onApprove, onRequestChanges, onReject }) => {
  if (!request) return null;

  return (
    <div className="bg-white border-t border-premium-border p-4 flex items-center justify-between shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)]">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-600">
          {request.requester.avatar}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900 leading-tight">Requested by {request.requester.name}</p>
          <p className="text-xs text-slate-500 font-medium">{new Date(request.submittedAt).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {request.status === 'Approved' ? (
          <div className="px-4 py-2 bg-emerald-50 text-emerald-700 font-bold rounded-xl flex items-center space-x-2">
            <Check size={16} />
            <span>Already Approved</span>
          </div>
        ) : (
          <>
            <button 
              onClick={onReject}
              className="px-4 py-2.5 text-sm font-bold text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors flex items-center space-x-2"
            >
              <X size={16} />
              <span>Reject</span>
            </button>
            <button 
              onClick={onRequestChanges}
              className="px-4 py-2.5 text-sm font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-xl transition-colors flex items-center space-x-2 border border-amber-200 shadow-sm"
            >
              <MessageSquareWarning size={16} />
              <span>Request Changes</span>
            </button>
            <Button 
              variant="primary" 
              className="bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200 flex items-center space-x-2 px-6"
              onClick={onApprove}
            >
              <Check size={16} />
              <span>Approve</span>
            </Button>
          </>
        )}
      </div>
    </div>
  );
};
