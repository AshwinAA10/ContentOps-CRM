import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card } from '../ui/Card';

const datasets: Record<string, any[]> = {
  '7d': [
    { name: 'Mon', linkedin: 4000, twitter: 2400, instagram: 2400 },
    { name: 'Tue', linkedin: 3000, twitter: 1398, instagram: 2210 },
    { name: 'Wed', linkedin: 2000, twitter: 9800, instagram: 2290 },
    { name: 'Thu', linkedin: 2780, twitter: 3908, instagram: 2000 },
    { name: 'Fri', linkedin: 1890, twitter: 4800, instagram: 2181 },
    { name: 'Sat', linkedin: 2390, twitter: 3800, instagram: 2500 },
    { name: 'Sun', linkedin: 3490, twitter: 4300, instagram: 2100 },
  ],
  '30d': [
    { name: 'Week 1', linkedin: 14000, twitter: 12400, instagram: 9400 },
    { name: 'Week 2', linkedin: 13000, twitter: 15398, instagram: 12210 },
    { name: 'Week 3', linkedin: 18000, twitter: 19800, instagram: 14290 },
    { name: 'Week 4', linkedin: 22780, twitter: 13908, instagram: 17000 },
  ],
  '90d': [
    { name: 'Month 1', linkedin: 64000, twitter: 52400, instagram: 49400 },
    { name: 'Month 2', linkedin: 73000, twitter: 65398, instagram: 52210 },
    { name: 'Month 3', linkedin: 88000, twitter: 79800, instagram: 64290 },
  ],
  '1y': [
    { name: 'Q1', linkedin: 164000, twitter: 152400, instagram: 149400 },
    { name: 'Q2', linkedin: 173000, twitter: 165398, instagram: 152210 },
    { name: 'Q3', linkedin: 188000, twitter: 179800, instagram: 164290 },
    { name: 'Q4', linkedin: 222780, twitter: 113908, instagram: 117000 },
  ],
};

export const PerformanceOverview: React.FC = () => {
  const [timeframe, setTimeframe] = useState('7d');
  const activeData = datasets[timeframe];

  return (
    <Card className="flex flex-col h-full">
      <div className="p-5 border-b border-premium-border flex justify-between items-center bg-slate-50/50">
        <h3 className="font-semibold text-slate-900 text-sm">Audience Reach</h3>
        <div className="flex space-x-1 bg-slate-200/50 p-1 rounded-lg">
          {['7d', '30d', '90d', '1y'].map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                timeframe === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-6 h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={activeData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLinkedin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorTwitter" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px -8px rgba(0,0,0,0.1)' }}
            />
            <Area isAnimationActive={true} animationDuration={800} type="monotone" dataKey="twitter" stackId="1" stroke="#0ea5e9" fill="url(#colorTwitter)" strokeWidth={2} />
            <Area isAnimationActive={true} animationDuration={800} type="monotone" dataKey="linkedin" stackId="1" stroke="#4f46e5" fill="url(#colorLinkedin)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
