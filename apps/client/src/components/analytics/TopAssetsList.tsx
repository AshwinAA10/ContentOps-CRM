import React from 'react';
import { motion } from 'framer-motion';
import { Play, ImageIcon, TrendingUp, Eye, Heart, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const topAssets = [
  { id: 1, title: 'Product Launch Teaser', type: 'video', views: '142K', likes: '12K', comments: '842', er: '8.4%', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80' },
  { id: 2, title: 'Q3 Report Infographic', type: 'image', views: '89K', likes: '4K', comments: '120', er: '4.6%', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80' },
  { id: 3, title: 'Customer Testimonial', type: 'video', views: '65K', likes: '8K', comments: '340', er: '12.8%', image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&q=80' },
  { id: 4, title: 'Behind the Scenes', type: 'image', views: '45K', likes: '5K', comments: '450', er: '11.1%', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80' },
];

export const TopAssetsList: React.FC = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] overflow-hidden"
    >
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Top Performing Assets</h2>
          <p className="text-sm text-slate-500">Highest engagement across all channels (30d)</p>
        </div>
        <button 
          onClick={() => navigate('/assets')}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          View All
        </button>
      </div>

      <div className="p-6">
        <div className="flex overflow-x-auto custom-scrollbar pb-4 gap-6 snap-x">
          {topAssets.map((asset) => (
            <div key={asset.id} className="min-w-[280px] sm:min-w-[320px] rounded-2xl overflow-hidden group border border-slate-200 shadow-sm snap-start shrink-0 relative bg-slate-900 cursor-pointer">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-40 transition-opacity duration-500"
                style={{ backgroundImage: `url(${asset.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              
              {/* Content */}
              <div className="relative h-[220px] p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                    {asset.type === 'video' ? <Play size={14} fill="currentColor" /> : <ImageIcon size={14} />}
                  </div>
                  <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 flex items-center space-x-1 text-emerald-400 text-xs font-bold shadow-sm">
                    <TrendingUp size={12} />
                    <span>{asset.er} ER</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold text-lg leading-tight mb-3 group-hover:text-indigo-300 transition-colors">{asset.title}</h3>
                  <div className="flex items-center space-x-4 text-slate-300 text-xs font-medium">
                    <div className="flex items-center space-x-1.5">
                      <Eye size={14} className="text-slate-400" />
                      <span>{asset.views}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Heart size={14} className="text-slate-400" />
                      <span>{asset.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <MessageCircle size={14} className="text-slate-400" />
                      <span>{asset.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
