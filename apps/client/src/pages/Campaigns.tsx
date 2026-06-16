import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { campaignService, type Campaign } from '../services/campaignService';
import { CampaignBoard } from '../components/campaigns/CampaignBoard';
import { CampaignTimeline } from '../components/campaigns/CampaignTimeline';
import { CreateCampaignModal } from '../components/campaigns/CreateCampaignModal';
import { Button } from '../components/ui/Button';
import { LayoutGrid, GanttChartSquare, List, Target, TrendingUp, CircleDollarSign } from 'lucide-react';
import { useToast } from '../components/ui/Toast';

type ViewMode = 'board' | 'timeline' | 'list';

export const Campaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('board');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        const data = await campaignService.getAll();
        setCampaigns(data);
      } catch (error) {
        console.error('Failed to fetch campaigns', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  const handleCreateCampaign = async (data: any) => {
    try {
      setLoading(true);
      await campaignService.create({
        name: data.name,
        startDate: data.startDate,
        endDate: data.endDate,
        budget: data.budget,
        spend: 0,
        status: data.status,
        progress: 0,
        ownerId: 'user-1',
        agencyId: '1',
      } as any);
      const updated = await campaignService.getAll();
      setCampaigns(updated);
      setIsModalOpen(false);
      toast('Campaign created successfully', 'success');
    } catch (error) {
      toast('Failed to create campaign', 'error');
    } finally {
      setLoading(false);
    }
  };

  const totalBudget = campaigns.reduce((acc, c) => acc + c.budget, 0);
  const totalSpend = campaigns.reduce((acc, c) => acc + c.spend, 0);
  const activeCount = campaigns.filter(c => c.status === 'Active' || c.status === 'In Production').length;

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] overflow-hidden">
      
      {/* Header Area */}
      <div className="mb-6 shrink-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Campaigns</h1>
            <p className="text-slate-500 mt-1">Plan, track, and execute your high-level content initiatives</p>
          </div>
          <Button 
            variant="primary" 
            className="shadow-lg shadow-indigo-200"
            onClick={() => setIsModalOpen(true)}
          >
            Create Campaign
          </Button>
        </div>

        {/* Top Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl border border-premium-border shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Target size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Active Campaigns</p>
              <h3 className="text-2xl font-bold text-slate-900">{activeCount}</h3>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-premium-border shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CircleDollarSign size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Total Budget</p>
              <h3 className="text-2xl font-bold text-slate-900">${(totalBudget / 1000).toFixed(1)}k</h3>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-premium-border shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Total Spend</p>
              <h3 className="text-2xl font-bold text-slate-900">${(totalSpend / 1000).toFixed(1)}k</h3>
            </div>
          </div>
        </div>

        {/* View Toggles */}
        <div className="flex items-center space-x-2 border-b border-premium-border pb-px">
          <button 
            onClick={() => setViewMode('board')}
            className={`flex items-center space-x-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${viewMode === 'board' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
          >
            <LayoutGrid size={16} />
            <span>Kanban Board</span>
          </button>
          <button 
            onClick={() => setViewMode('timeline')}
            className={`flex items-center space-x-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${viewMode === 'timeline' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
          >
            <GanttChartSquare size={16} />
            <span>Timeline</span>
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`flex items-center space-x-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${viewMode === 'list' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
          >
            <List size={16} />
            <span>List View</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Area */}
      <div className="flex-1 overflow-hidden relative">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {viewMode === 'board' && (
              <motion.div
                key="board"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <CampaignBoard campaigns={campaigns} />
              </motion.div>
            )}
            
            {viewMode === 'timeline' && (
              <motion.div
                key="timeline"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <CampaignTimeline campaigns={campaigns} />
              </motion.div>
            )}

            {viewMode === 'list' && (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full flex items-center justify-center bg-white rounded-2xl border border-premium-border"
              >
                <div className="text-center">
                  <List size={48} className="mx-auto text-slate-300 mb-4" />
                  <h3 className="text-lg font-bold text-slate-900">List View Coming Soon</h3>
                  <p className="text-slate-500 mt-1">We're putting the finishing touches on the dense table view.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      <CreateCampaignModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateCampaign}
      />
    </div>
  );
};
