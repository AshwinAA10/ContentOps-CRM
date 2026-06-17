import React from 'react';
import { motion, Variants } from 'framer-motion';
import { KPICards } from '../components/ui/KPICards';
import { OperationsAssistant } from '../components/dashboard/OperationsAssistant';
import { PerformanceOverview } from '../components/dashboard/PerformanceOverview';
import { PublishingToday } from '../components/dashboard/PublishingToday';
import { ApprovalQueue } from '../components/dashboard/ApprovalQueue';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { CampaignHealth } from '../components/dashboard/CampaignHealth';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { useToast } from '../components/ui/Toast';
import { useNavigate } from 'react-router-dom';
import { Skeleton } from '../components/ui/Skeleton';

export const Dashboard: React.FC = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  // Animation variants
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const [loading, setLoading] = React.useState(true);
  
  React.useEffect(() => {
    // Simulate initial data fetch
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="pb-12 max-w-[1600px] mx-auto space-y-6">
        <div className="mb-8 flex items-end justify-between">
          <div className="space-y-2">
            <Skeleton variant="text" className="h-8 w-64" />
            <Skeleton variant="text" className="h-4 w-48" />
          </div>
          <div className="flex space-x-3">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32" />)}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <Skeleton className="h-[400px] xl:col-span-2" />
          <Skeleton className="h-[400px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12 max-w-[1600px] mx-auto">
      {/* Header Actions */}
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Operations Command Center</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time pipeline health and required actions.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => navigate('/assets?upload=true')}
            className="flex items-center space-x-2 px-4 py-2 bg-white border border-premium-border hover:border-slate-300 rounded-xl shadow-premium-sm text-slate-700 font-medium transition-all hover:bg-slate-50"
          >
            <Upload size={16} />
            <span>Upload Assets</span>
          </button>
          <button 
            onClick={() => navigate('/campaigns')}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-premium-sm font-medium transition-all"
          >
            <span>Create Campaign</span>
          </button>
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        {/* Row 1: KPI Cards */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <KPICards 
            title="Operations Health" 
            value="94" 
            secondaryValue="/ 100"
            context="Based on pipeline velocity & approvals"
            trend="Excellent" 
            data={[88, 89, 90, 92, 91, 94, 94]} 
            type="increase" 
            onClick={() => navigate('/analytics')}
          />
          <KPICards 
            title="Published This Week" 
            value="18" 
            secondaryValue="assets"
            context="2 published today"
            trend="+12%" 
            data={[10, 15, 12, 18, 14, 16, 18]} 
            type="increase" 
            onClick={() => navigate('/assets')}
          />
          <KPICards 
            title="Approval Queue" 
            value="4" 
            secondaryValue="waiting"
            context="Average review time: 2.4 hrs"
            trend="-2" 
            data={[8, 7, 5, 6, 4, 5, 4]} 
            type="decrease" 
            onClick={() => navigate('/approvals')}
          />
          <KPICards 
            title="Avg Engagement" 
            value="4.8%" 
            context="Across all monitored platforms"
            trend="Stable" 
            data={[4.5, 4.6, 4.8, 4.7, 4.8, 4.8, 4.8]} 
            type="neutral" 
            onClick={() => navigate('/analytics')}
          />
        </motion.div>

        {/* Row 2: Performance & Assistant */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <motion.div variants={item} className="xl:col-span-2">
            <PerformanceOverview />
          </motion.div>
          <motion.div variants={item}>
            <OperationsAssistant />
          </motion.div>
        </div>

        {/* Row 3: Workflow Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <motion.div variants={item} className="xl:col-span-1 h-[400px]">
            <ApprovalQueue />
          </motion.div>
          <motion.div variants={item} className="xl:col-span-1 h-[400px]">
            <PublishingToday />
          </motion.div>
          <motion.div variants={item} className="xl:col-span-1 h-[400px]">
            <CampaignHealth />
          </motion.div>
          <motion.div variants={item} className="xl:col-span-1 h-[400px]">
            <ActivityFeed />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};