import { useState } from 'react';
import { Play, Pause, MoreVertical, Edit2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useToast } from '../ui/Toast';

export const PublishingToday: React.FC = () => {
  const { toast } = useToast();
  const [posts, setPosts] = useState([
    { id: 1, title: 'Q3 Feature Launch Announcement', platform: 'LinkedIn', time: '10:00 AM', status: 'published', user: 'JD' },
    { id: 2, title: 'Product Tutorial Thread', platform: 'Twitter', time: '2:30 PM', status: 'scheduled', user: 'SA' },
    { id: 3, title: 'Behind the Scenes Office Tour', platform: 'Instagram', time: '4:45 PM', status: 'draft', user: 'JD' },
  ]);

  const toggleStatus = (id: number) => {
    setPosts(posts.map(p => {
      if (p.id === id) {
        if (p.status === 'scheduled') {
          toast('Post paused', 'info');
          return { ...p, status: 'draft' };
        } else if (p.status === 'draft') {
          toast('Post scheduled', 'success');
          return { ...p, status: 'scheduled' };
        }
      }
      return p;
    }));
  };

  return (
    <Card className="flex flex-col h-full">
      <div className="p-5 border-b border-premium-border flex justify-between items-center bg-slate-50/50">
        <h3 className="font-semibold text-slate-900 text-sm">Publishing Today</h3>
        <Badge variant="neutral">3 items</Badge>
      </div>
      
      <div className="flex-1 p-2 custom-scrollbar overflow-y-auto">
        <div className="flex flex-col space-y-1">
          {posts.map(post => (
            <div key={post.id} className="flex items-center p-3 hover:bg-slate-50 rounded-xl group transition-colors">
              <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center shrink-0 overflow-hidden relative border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase">{post.platform.slice(0, 2)}</span>
              </div>
              
              <div className="ml-3 flex-1 overflow-hidden">
                <h4 className="text-sm font-semibold text-slate-900 truncate">{post.title}</h4>
                <div className="flex items-center space-x-2 mt-0.5">
                  <span className="text-xs font-medium text-slate-500">{post.platform} • {post.time}</span>
                  <div className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    post.status === 'published' ? 'text-emerald-600' :
                    post.status === 'scheduled' ? 'text-blue-600' : 'text-amber-600'
                  }`}>
                    {post.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {post.status !== 'published' && (
                  <>
                    <button onClick={() => toast('Opening composer...', 'info')} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Edit">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => toggleStatus(post.id)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title={post.status === 'scheduled' ? 'Pause' : 'Publish Now'}>
                      {post.status === 'scheduled' ? <Pause size={14} /> : <Play size={14} />}
                    </button>
                  </>
                )}
                <button onClick={() => toast('More options menu', 'info')} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                  <MoreVertical size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
