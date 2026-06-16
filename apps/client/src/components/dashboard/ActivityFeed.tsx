import { useState, useEffect } from 'react';
import { Bot, Loader2, CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export const ActivityFeed: React.FC = () => {
  const [aiTasks, setAiTasks] = useState([
    { id: 'ai-1', action: 'Analyzing', target: 'Q3 Campaign Performance', status: 'running', time: 'Just now' },
    { id: 'ai-2', action: 'Generating', target: 'Carousel Thumbnails', status: 'running', time: '1m ago' },
  ]);

  useEffect(() => {
    // Simulate AI task completion after some time
    const timer = setTimeout(() => {
      setAiTasks(prev => prev.map(task => 
        task.id === 'ai-2' ? { ...task, action: 'Generated', status: 'completed' } : task
      ));
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const activities = [
    { id: 1, user: 'Sarah Adams', action: 'approved', target: 'Q3 Feature Launch Announcement', time: '10m ago', initials: 'SA', color: 'bg-emerald-100 text-emerald-700' },
    { id: 2, user: 'John Doe', action: 'scheduled', target: 'Product Tutorial Thread', time: '1h ago', initials: 'JD', color: 'bg-indigo-100 text-indigo-700' },
    { id: 3, user: 'TechContent Pro', action: 'uploaded', target: 'Cybersecurity eBook Draft.pdf', time: '2h ago', initials: 'TC', color: 'bg-purple-100 text-purple-700' },
  ];

  return (
    <Card className="flex flex-col h-full">
      <div className="p-5 border-b border-premium-border bg-slate-50/50 flex justify-between items-center">
        <h3 className="font-semibold text-slate-900 text-sm">Activity Feed</h3>
        <Badge variant="ai" className="animate-pulse">Live</Badge>
      </div>
      
      <div className="flex-1 p-5 overflow-y-auto custom-scrollbar">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-slate-200" />
          
          <div className="space-y-6">
            {/* Live AI Activities */}
            {aiTasks.map(task => (
              <div key={task.id} className="flex relative z-10">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shrink-0 shadow-sm ${task.status === 'running' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-emerald-50 text-emerald-600'}`}>
                  {task.status === 'running' ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                </div>
                <div className="ml-4 mt-1">
                  <p className="text-sm text-slate-900">
                    <span className="font-semibold text-indigo-700 mr-1 flex items-center inline-flex space-x-1">
                      <Bot size={14} className="mr-0.5" /> AI
                    </span>
                    {task.action} <span className="font-medium">{task.target}</span>
                  </p>
                  <span className="text-xs font-medium text-slate-400 mt-0.5 block">{task.time}</span>
                </div>
              </div>
            ))}

            {/* Human Activities */}
            {activities.map(activity => (
              <div key={activity.id} className="flex relative z-10">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-4 border-white shrink-0 shadow-sm ${activity.color}`}>
                  {activity.initials}
                </div>
                <div className="ml-4 mt-1">
                  <p className="text-sm text-slate-900">
                    <span className="font-semibold">{activity.user}</span> {activity.action} <span className="font-medium">{activity.target}</span>
                  </p>
                  <span className="text-xs font-medium text-slate-400 mt-0.5 block">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};
