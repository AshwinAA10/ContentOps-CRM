import React from 'react';
import { Sparkles, AlertCircle, TrendingDown, Clock, Activity, Zap } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { AIActionDrawer } from './AIActionDrawer';
import { AutoFixModal } from './AutoFixModal';

export const OperationsAssistant: React.FC = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<any>(null);

  const handleAutoFix = (issue: any) => {
    setSelectedIssue(issue);
    setModalOpen(true);
  };

  const handleGenerateAlternatives = (issue: any) => {
    setSelectedIssue(issue);
    setDrawerOpen(true);
  };

  return (
    <>
      <Card className="h-full flex flex-col border-purple-200 shadow-premium-md overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="p-5 border-b border-purple-100 flex items-center justify-between bg-purple-50/50">
        <div className="flex items-center space-x-2 text-purple-700">
          <Sparkles size={18} />
          <h2 className="font-semibold text-sm">Operations Assistant</h2>
        </div>
        <span className="text-[10px] uppercase tracking-wider font-bold text-purple-600 bg-purple-100 px-2 py-0.5 rounded">Active</span>
      </div>

      <div className="p-4 flex-1 flex flex-col space-y-4 overflow-y-auto custom-scrollbar">
        
        {/* Actionable AI Card 1 */}
        <div className="bg-white border border-rose-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-[10px] font-bold uppercase tracking-wider rounded">High Severity</span>
            </div>
            <div className="flex items-center space-x-3 text-xs font-bold">
              <span className="text-slate-500">Confidence: <span className="text-slate-900">94%</span></span>
              <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Est. Recovery: +11%</span>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 mb-4">
            <div className="p-2 bg-rose-50 text-rose-600 rounded-lg shrink-0 mt-0.5">
              <TrendingDown size={16} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 leading-tight">LinkedIn CTR dropped 8%</h4>
              <p className="text-xs text-slate-500 mt-1">The last 3 posts underperformed. Suggest switching to carousel format with a stronger hook.</p>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button 
              variant="primary" 
              size="sm" 
              className="flex-1 flex justify-center items-center"
              onClick={() => handleAutoFix({ title: 'LinkedIn CTR dropped 8%', impact: '+11% Recovery' })}
            >
              <Zap size={14} className="mr-1.5" /> Auto Fix
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              className="flex-1"
              onClick={() => handleGenerateAlternatives({ title: 'LinkedIn CTR dropped 8%' })}
            >
              Generate Alternatives
            </Button>
          </div>
        </div>

        {/* Actionable AI Card 2 */}
        <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-wider rounded">Medium Severity</span>
            </div>
            <div className="flex items-center space-x-3 text-xs font-bold">
              <span className="text-slate-500">Confidence: <span className="text-slate-900">88%</span></span>
              <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Est. Impact: +5%</span>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0 mt-0.5">
              <AlertCircle size={16} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 leading-tight">Approval Bottleneck Detected</h4>
              <p className="text-xs text-slate-500 mt-1">4 posts waiting for review &gt; 24h. Recommend auto-approving trusted creators or pinging reviewers.</p>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button 
              variant="primary" 
              size="sm" 
              className="flex-1 flex justify-center items-center"
              onClick={() => handleAutoFix({ title: 'Approval Bottleneck Detected', impact: 'Clear 4 items' })}
            >
              <Zap size={14} className="mr-1.5" /> Auto Fix
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              className="flex-1"
              onClick={() => handleGenerateAlternatives({ title: 'Approval Bottleneck Detected' })}
            >
              Generate Alternatives
            </Button>
          </div>
        </div>

        {/* Actionable AI Card 3 */}
        <div className="bg-white border border-indigo-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-wider rounded">Opportunity</span>
            </div>
            <div className="flex items-center space-x-3 text-xs font-bold">
              <span className="text-slate-500">Confidence: <span className="text-slate-900">92%</span></span>
              <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Est. Impact: High Reach</span>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 mb-4">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0 mt-0.5">
              <Activity size={16} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 leading-tight">Trending Topic: "AI Workflows"</h4>
              <p className="text-xs text-slate-500 mt-1">Your audience is highly engaged with this topic right now. Draft a quick take?</p>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button 
              variant="primary" 
              size="sm" 
              className="flex-1 flex justify-center items-center"
              onClick={() => handleAutoFix({ title: 'Trending Topic: "AI Workflows"', impact: 'Draft created' })}
            >
              <Zap size={14} className="mr-1.5" /> Auto Draft
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              className="flex-1"
              onClick={() => handleGenerateAlternatives({ title: 'Trending Topic: "AI Workflows"' })}
            >
              Generate Angles
            </Button>
          </div>
        </div>

      </div>
    </Card>

    <AIActionDrawer 
      isOpen={drawerOpen} 
      onClose={() => setDrawerOpen(false)} 
      contextTitle={selectedIssue?.title} 
    />
    
    <AutoFixModal 
      isOpen={modalOpen} 
      onClose={() => setModalOpen(false)} 
      issueTitle={selectedIssue?.title}
      impact={selectedIssue?.impact}
    />
    </>
  );
};
