import React, { useState } from 'react';
import type { Comment } from '../../services/approvalService';
import { Button } from '../ui/Button';
import { Send } from 'lucide-react';

interface CommentThreadProps {
  comments: Comment[];
  onAddComment?: (text: string) => void;
}

export const CommentThread: React.FC<CommentThreadProps> = ({ comments, onAddComment }) => {
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddComment?.(newComment);
    setNewComment('');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-premium-border shadow-sm overflow-hidden">
      <div className="p-4 border-b border-premium-border bg-slate-50/50">
        <h3 className="font-bold text-slate-900">Review Comments ({comments.length})</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {comments.length === 0 ? (
          <div className="text-center text-sm text-slate-500 py-8">
            No comments yet. Be the first to leave feedback.
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex space-x-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">
                {comment.author.avatar}
              </div>
              <div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-sm font-bold text-slate-900">{comment.author.name}</span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    {new Date(comment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="mt-1 bg-slate-50 p-3 rounded-xl rounded-tl-none border border-slate-100 text-sm text-slate-700">
                  {comment.text}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t border-premium-border bg-slate-50">
        <form onSubmit={handleSubmit} className="flex items-end space-x-2">
          <div className="flex-1 relative">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Leave a comment..."
              className="w-full resize-none rounded-xl border-premium-border bg-white p-3 pr-10 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 custom-scrollbar outline-none transition-all"
              rows={2}
            />
          </div>
          <Button 
            type="submit" 
            variant="primary" 
            className="shrink-0 rounded-xl h-auto p-3"
            disabled={!newComment.trim()}
          >
            <Send size={18} />
          </Button>
        </form>
      </div>
    </div>
  );
};
