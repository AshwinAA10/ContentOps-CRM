import React, { useEffect, useState } from 'react';
import { analyticsService } from '../services/analyticsService';
import { AnalyticsKPIs } from '../components/analytics/AnalyticsKPIs';
import { AnalyticsMainChart } from '../components/analytics/AnalyticsMainChart';
import { AnalyticsDemographics } from '../components/analytics/AnalyticsDemographics';
import { TopAssetsList } from '../components/analytics/TopAssetsList';
import { motion } from 'framer-motion';
import { useToast } from '../components/ui/Toast';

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
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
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