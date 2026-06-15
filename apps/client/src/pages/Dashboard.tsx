import React, { useEffect, useState } from 'react';
import { KPICards } from '../components/ui/KPICards';
import { AnalyticsCharts } from '../components/ui/AnalyticsCharts';
import { analyticsService } from '../services/analyticsService';

export const Dashboard: React.FC = () => {
  const [summary, setSummary] = useState<any>(null);
  const [kpiData, setKPIData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-[200px]">
          <div className="animate-spin rounded-full border-4 border-t-indigo-600 w-12 h-12"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {summary && (
          <>
            <KPICards title="Agencies" value={summary.totalAgencies} />
            <KPICards title="Users" value={summary.totalUsers} />
            <KPICards title="Assets" value={summary.totalAssets} />
            <KPICards title="Schedules" value={summary.totalSchedules} />
            <KPICards title="Channels" value={summary.totalChannels} />
            <KPICards title="Analytics Snapshots" value={summary.totalAnalyticsSnapshots} />
          </>
        )}
      </div>
      <div className="space-y-6">
        <AnalyticsCharts data={kpiData} />
      </div>
    </div>
  );
};