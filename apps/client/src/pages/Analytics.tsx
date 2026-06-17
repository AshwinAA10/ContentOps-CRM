import React, { useEffect, useState } from 'react';
import { analyticsService } from '../services/analyticsService';
import { AnalyticsKPIs } from '../components/analytics/AnalyticsKPIs';
import { AnalyticsMainChart } from '../components/analytics/AnalyticsMainChart';
import { AnalyticsDemographics } from '../components/analytics/AnalyticsDemographics';
import { TopAssetsList } from '../components/analytics/TopAssetsList';
import { motion } from 'framer-motion';
import { useToast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';

export const Analytics: React.FC = () => {
  const [summary, setSummary] = useState<any>(null);
  const [kpiData, setKPIData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryData, kpiData] = await Promise.all([
          analyticsService.getSummary(),
          analyticsService.getKPIAggregation(),
        ]);
        setSummary(summaryData);
        setKPIData(kpiData);
      } catch (error) {
        console.error('Failed to fetch analytics data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="pb-12 min-h-full space-y-6 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-[120px]" />
          ))}
        </div>
        <Skeleton className="h-[400px] w-full" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-[300px]" />
          <Skeleton className="h-[300px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12 min-h-full">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Performance Analytics</h1>
          <p className="text-slate-500 mt-1">Track engagement, reach, and conversion across all channels</p>
        </div>
        <button 
          onClick={() => toast('Exporting report as PDF...', 'success')}
          className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-medium shadow-sm transition-all active:scale-95 flex items-center space-x-2"
        >
          <span>Export Report</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* KPI Cards Row */}
        <AnalyticsKPIs />

        {/* Main Performance Area Chart */}
        <AnalyticsMainChart />

        {/* Demographics & Formats */}
        <AnalyticsDemographics />

        {/* Top Assets Carousel */}
        <TopAssetsList />
      </motion.div>
    </div>
  );
};