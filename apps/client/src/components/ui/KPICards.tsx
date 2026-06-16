import React from 'react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';

interface KPICardsProps {
  title: string;
  value: string | number;
  secondaryValue?: string;
  context?: string;
  trend: string;
  data: number[];
  type: 'increase' | 'decrease' | 'neutral';
  onClick?: () => void;
}

export const KPICards: React.FC<KPICardsProps> = ({ title, value, secondaryValue, context, trend, data, type, onClick }) => {
  const chartData = data.map((v, i) => ({ name: i, value: v }));
  const isPositive = type === 'increase';
  const isNeutral = type === 'neutral';

  const colorMap = {
    increase: { stroke: '#10b981', fill: '#10b981' },
    decrease: { stroke: '#f43f5e', fill: '#f43f5e' },
    neutral: { stroke: '#64748b', fill: '#64748b' }
  };

  return (
    <Card hoverable className={`p-5 flex flex-col h-full relative overflow-hidden group ${onClick ? 'cursor-pointer' : ''}`} onClick={onClick}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-semibold text-slate-500 tracking-tight">{title}</h3>
        <Badge variant={isNeutral ? 'neutral' : isPositive ? 'success' : 'error'}>
          {isNeutral ? <Minus size={12} className="mr-1" /> : isPositive ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
          {trend}
        </Badge>
      </div>
      
      <div className="flex-1 flex flex-col justify-end mt-4">
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-slate-900 tracking-tight">{value}</span>
          {secondaryValue && (
            <span className="text-sm font-medium text-slate-500">{secondaryValue}</span>
          )}
        </div>
        {context && (
          <p className="text-xs text-slate-400 font-medium mt-1">{context}</p>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 opacity-30 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`color-${title}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colorMap[type].fill} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={colorMap[type].fill} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke={colorMap[type].stroke} 
              fillOpacity={1} 
              fill={`url(#color-${title})`} 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};