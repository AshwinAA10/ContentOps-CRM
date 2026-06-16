import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Users, MousePointerClick, Activity, TrendingUp } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const kpis = [
  { id: 1, label: 'Total Reach', value: '2.4M', change: '+14.5%', isUp: true, icon: Users, data: [10, 25, 20, 45, 30, 60, 50, 80], color: '#6366f1' }, // Indigo
  { id: 2, label: 'Engagement Rate', value: '4.8%', change: '+1.2%', isUp: true, icon: Activity, data: [30, 20, 40, 35, 50, 45, 60, 55], color: '#ec4899' }, // Pink
  { id: 3, label: 'Conversion Rate', value: '1.2%', change: '-0.4%', isUp: false, icon: MousePointerClick, data: [80, 75, 60, 65, 50, 55, 40, 45], color: '#f43f5e' }, // Rose
  { id: 4, label: 'Follower Growth', value: '12.4K', change: '+22.4%', isUp: true, icon: TrendingUp, data: [5, 10, 15, 25, 40, 60, 85, 120], color: '#0ea5e9' }, // Sky
];

export const AnalyticsKPIs: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        const chartData = kpi.data.map((val, i) => ({ value: val, index: i }));

        return (
          <motion.div
            key={kpi.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] relative overflow-hidden group hover:border-slate-300 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">{kpi.label}</p>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{kpi.value}</h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:scale-110 transition-transform duration-300" style={{ color: kpi.color }}>
                <Icon size={20} />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className={`flex items-center space-x-1 text-xs font-bold ${kpi.isUp ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'} px-2 py-1 rounded-md`}>
                {kpi.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span>{kpi.change}</span>
              </div>
              
              {/* Sparkline */}
              <div className="h-10 w-24 opacity-60 group-hover:opacity-100 transition-opacity">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id={`grad-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={kpi.color} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={kpi.color} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke={kpi.color} 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill={`url(#grad-${kpi.id})`} 
                      isAnimationActive={true}
                      animationDuration={800}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
