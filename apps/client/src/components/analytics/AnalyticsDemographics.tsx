import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const demoData = [
  { name: '18-24', value: 400, color: '#4f46e5' },
  { name: '25-34', value: 800, color: '#ec4899' },
  { name: '35-44', value: 300, color: '#0ea5e9' },
  { name: '45-54', value: 200, color: '#8b5cf6' },
  { name: '55+', value: 100, color: '#cbd5e1' },
];

const contentData = [
  { name: 'Video', rate: 6.8, color: '#4f46e5' },
  { name: 'Carousel', rate: 4.5, color: '#ec4899' },
  { name: 'Image', rate: 3.2, color: '#0ea5e9' },
  { name: 'Text', rate: 1.8, color: '#cbd5e1' },
];

export const AnalyticsDemographics: React.FC = () => {
  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white text-xs font-bold py-1.5 px-3 rounded-lg shadow-xl border border-slate-700">
          {payload[0].name}: {payload[0].value}
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white text-xs font-bold py-1.5 px-3 rounded-lg shadow-xl border border-slate-700">
          {payload[0].payload.name}: {payload[0].value}% ER
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      {/* Age Demographics */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex flex-col"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-1">Audience Age</h3>
        <p className="text-xs text-slate-500 mb-6">Distribution across all connected platforms</p>
        
        <div className="flex-1 flex items-center justify-center min-h-[200px] relative">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={demoData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                animationDuration={800}
              >
                {demoData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} className="stroke-white stroke-2 hover:opacity-80 transition-opacity outline-none" />
                ))}
              </Pie>
              <RechartsTooltip content={<CustomPieTooltip />} cursor={false} />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Center Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-black text-slate-900">1.8k</span>
            <span className="text-xs font-semibold text-slate-500">Total Avg</span>
          </div>
        </div>

        {/* Custom Legend */}
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          {demoData.map(item => (
            <div key={item.name} className="flex items-center space-x-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs font-medium text-slate-600">{item.name}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Content Type Performance */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex flex-col"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-1">Format Engagement</h3>
        <p className="text-xs text-slate-500 mb-6">Average engagement rate by content format</p>
        
        <div className="flex-1 min-h-[200px]">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={contentData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12, fontWeight: 600}} width={70} />
              <RechartsTooltip content={<CustomBarTooltip />} cursor={{ fill: '#f8fafc' }} />
              <Bar dataKey="rate" radius={[0, 4, 4, 0]} barSize={24} animationDuration={800}>
                {contentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};
