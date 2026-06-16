import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Week 1', LinkedIn: 4000, Twitter: 2400, Instagram: 2400 },
  { name: 'Week 2', LinkedIn: 3000, Twitter: 1398, Instagram: 2210 },
  { name: 'Week 3', LinkedIn: 2000, Twitter: 9800, Instagram: 2290 },
  { name: 'Week 4', LinkedIn: 2780, Twitter: 3908, Instagram: 2000 },
  { name: 'Week 5', LinkedIn: 1890, Twitter: 4800, Instagram: 2181 },
  { name: 'Week 6', LinkedIn: 2390, Twitter: 3800, Instagram: 2500 },
  { name: 'Week 7', LinkedIn: 3490, Twitter: 4300, Instagram: 2100 },
];

export const AnalyticsMainChart: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d'|'30d'|'90d'|'1y'>('30d');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md border border-slate-200 p-4 rounded-xl shadow-xl">
          <p className="font-bold text-slate-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between space-x-6 text-sm mb-1">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-slate-600 font-medium">{entry.name}</span>
              </div>
              <span className="font-bold text-slate-900">{entry.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] w-full mb-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Platform Performance</h2>
          <p className="text-sm text-slate-500">Reach and engagement across connected channels</p>
        </div>
        
        {/* Timeframe Toggles */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
          {(['7d', '30d', '90d', '1y'] as const).map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                timeframe === tf 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tf.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorLinkedIn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorTwitter" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorInstagram" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px', fontWeight: 500, color: '#475569' }} />
            
            <Area type="monotone" dataKey="LinkedIn" stackId="1" stroke="#4f46e5" strokeWidth={3} fill="url(#colorLinkedIn)" activeDot={{r: 6, strokeWidth: 0}} animationDuration={800} />
            <Area type="monotone" dataKey="Twitter" stackId="1" stroke="#0ea5e9" strokeWidth={3} fill="url(#colorTwitter)" activeDot={{r: 6, strokeWidth: 0}} animationDuration={800} />
            <Area type="monotone" dataKey="Instagram" stackId="1" stroke="#ec4899" strokeWidth={3} fill="url(#colorInstagram)" activeDot={{r: 6, strokeWidth: 0}} animationDuration={800} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
