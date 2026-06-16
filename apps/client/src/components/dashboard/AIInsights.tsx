import React from 'react';
import { Lightbulb, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';

const insights = [
  {
    id: 1,
    type: 'positive',
    icon: TrendingUp,
    title: 'Instagram Engagement Up',
    description: 'Reels posted between 4-6 PM are seeing 12% higher engagement this week.',
    action: 'Schedule More'
  },
  {
    id: 2,
    type: 'warning',
    icon: AlertCircle,
    title: 'LinkedIn Underperforming',
    description: 'Your recent B2B posts have lower CTR. Consider adding more visual assets.',
    action: 'Review Assets'
  },
  {
    id: 3,
    type: 'idea',
    icon: Lightbulb,
    title: 'Trending Opportunity',
    description: 'The hashtag #ContentStrategy is trending in your niche.',
    action: 'Create Draft'
  }
];

export const AIInsights: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 shadow-lg h-full text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
      
      <div className="flex items-center space-x-2 mb-6 relative z-10">
        <SparklesIcon />
        <h2 className="text-lg font-bold tracking-tight">AI Insights</h2>
      </div>

      <div className="space-y-4 relative z-10">
        {insights.map((insight) => (
          <div key={insight.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/15 transition-colors">
            <div className="flex items-start space-x-3">
              <div className={`mt-0.5 p-1.5 rounded-lg ${
                insight.type === 'positive' ? 'bg-emerald-500/20 text-emerald-300' : 
                insight.type === 'warning' ? 'bg-amber-500/20 text-amber-300' : 
                'bg-blue-500/20 text-blue-300'
              }`}>
                <insight.icon size={16} />
              </div>
              <div>
                <h4 className="font-medium text-sm text-slate-100">{insight.title}</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{insight.description}</p>
                <button className="mt-3 text-xs font-semibold text-indigo-300 hover:text-indigo-200 flex items-center space-x-1 group transition-colors">
                  <span>{insight.action}</span>
                  <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SparklesIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-300">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
  </svg>
);
