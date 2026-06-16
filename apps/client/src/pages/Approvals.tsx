import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { approvalService, type ApprovalRequest, type Comment } from '../services/approvalService';
import { ContentDiffViewer } from '../components/approvals/ContentDiffViewer';
import { CommentThread } from '../components/approvals/CommentThread';
import { ApprovalActionBar } from '../components/approvals/ApprovalActionBar';
import { FileText, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

export const Approvals: React.FC = () => {
  const [queue, setQueue] = useState<ApprovalRequest[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQueue();
  }, []);

  const fetchQueue = async () => {
    try {
      setLoading(true);
      const data = await approvalService.getQueue();
      setQueue(data);
      if (data.length > 0) {
        setSelectedId(data[0].id);
      }
    } catch (error) {
      console.error('Failed to fetch approvals:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectedRequest = queue.find(r => r.id === selectedId) || null;

  const handleAction = (id: string, newStatus: ApprovalRequest['status']) => {
    setQueue(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  const handleAddComment = (id: string, text: string) => {
    setQueue(prev => prev.map(r => {
      if (r.id === id) {
        const newComment: Comment = {
          id: Date.now().toString(),
          author: { name: 'Current User', avatar: 'CU' },
          text,
          timestamp: new Date().toISOString()
        };
        return { ...r, comments: [...r.comments, newComment] };
      }
      return r;
    }));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending': return <Clock size={14} className="text-amber-500" />;
      case 'Changes Requested': return <AlertCircle size={14} className="text-rose-500" />;
      case 'Approved': return <CheckCircle2 size={14} className="text-emerald-500" />;
      default: return null;
    }
  };

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-slate-50/30 rounded-2xl border border-premium-border shadow-premium-sm">
      
      {/* Left Pane: Approval Queue */}
      <div className="w-80 shrink-0 border-r border-premium-border bg-white flex flex-col">
        <div className="p-6 border-b border-premium-border shrink-0">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Review Queue</h1>
          <p className="text-sm text-slate-500 mt-1">Pending your approval ({queue.filter(q => q.status === 'Pending').length})</p>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
          {loading ? (
            <div className="flex justify-center p-8">
              <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
          ) : (
            queue.map(request => (
              <div 
                key={request.id}
                onClick={() => setSelectedId(request.id)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${
                  selectedId === request.id 
                    ? 'bg-indigo-50/50 border-indigo-200 shadow-sm' 
                    : 'bg-white border-transparent hover:border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 rounded">
                    {request.platform}
                  </span>
                  {getStatusIcon(request.status)}
                </div>
                <h3 className={`font-bold text-sm mb-1 line-clamp-1 ${selectedId === request.id ? 'text-indigo-900' : 'text-slate-900'}`}>
                  {request.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{request.requester.name}</span>
                  <span>{new Date(request.submittedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Pane: Main Review Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50/50 relative">
        <AnimatePresence mode="wait">
          {selectedRequest ? (
            <motion.div
              key={selectedRequest.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col min-h-0"
            >
              {/* Review Area Header */}
              <div className="p-6 shrink-0 border-b border-premium-border bg-white flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <FileText size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedRequest.title}</h2>
                  <p className="text-sm text-slate-500 font-medium mt-0.5">
                    {selectedRequest.campaign || 'Standalone Post'} • {selectedRequest.platform}
                  </p>
                </div>
              </div>

              {/* Review Content Split */}
              <div className="flex-1 flex overflow-hidden p-6 gap-6">
                <div className="flex-1 flex flex-col min-w-0">
                  <ContentDiffViewer 
                    original={selectedRequest.original} 
                    proposed={selectedRequest.proposed} 
                  />
                </div>
                
                <div className="w-80 shrink-0 flex flex-col">
                  <CommentThread 
                    comments={selectedRequest.comments} 
                    onAddComment={(text) => handleAddComment(selectedRequest.id, text)}
                  />
                </div>
              </div>

              {/* Action Bar */}
              <div className="shrink-0 z-10">
                <ApprovalActionBar 
                  request={selectedRequest}
                  onApprove={() => handleAction(selectedRequest.id, 'Approved')}
                  onRequestChanges={() => handleAction(selectedRequest.id, 'Changes Requested')}
                  onReject={() => handleAction(selectedRequest.id, 'Changes Requested')} // Mapped reject to changes requested for demo
                />
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-400">
              Select an item from the queue to review
            </div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
