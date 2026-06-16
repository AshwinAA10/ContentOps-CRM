import React from 'react';
import { Building2 } from 'lucide-react';
import { useToast } from '../components/ui/Toast';

export const Agencies: React.FC = () => {
  const { toast } = useToast();

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Agencies</h1>
        <p className="text-slate-500 mt-1">Manage your client agencies and workspaces.</p>
      </div>
      <div className="flex-1 bg-white rounded-2xl border border-premium-border shadow-premium-sm flex flex-col items-center justify-center p-8">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100 shadow-inner">
          <Building2 size={32} className="text-slate-400" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">No Agencies Found</h3>
        <p className="text-slate-500 mt-1 max-w-sm text-center">You haven't set up any additional agencies yet. Create your first agency to start managing external clients.</p>
        <button 
          onClick={() => toast('Agency Creation Wizard will be available soon.', 'info')}
          className="mt-6 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-premium-sm font-medium transition-all"
        >
          Create Agency
        </button>
      </div>
    </div>
  );
};
