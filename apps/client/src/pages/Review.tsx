import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDataStore } from '../store/dataStore';
import { Play, Pause, MessageSquare, CheckCircle, XCircle, Clock, Send, MoreVertical, Check, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Review: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { approvals, updateApproval } = useDataStore();
  const approval = approvals.find(a => a.id === id);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10); // Default to 10s if metadata fails
  
  const [commentText, setCommentText] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);
  const [commentTimestamp, setCommentTimestamp] = useState<number>(0);

  const [hasActed, setHasActed] = useState<string | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      const vid = videoRef.current;
      const updateTime = () => setCurrentTime(vid.currentTime);
      const updateDuration = () => setDuration(vid.duration || 10);
      
      vid.addEventListener('timeupdate', updateTime);
      vid.addEventListener('loadedmetadata', updateDuration);
      
      return () => {
        vid.removeEventListener('timeupdate', updateTime);
        vid.removeEventListener('loadedmetadata', updateDuration);
      };
    }
  }, []);

  if (!approval) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <AlertCircle size={48} className="mx-auto text-rose-500 mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Link Expired or Invalid</h2>
          <p className="text-slate-500">This magic link is no longer active.</p>
        </div>
      </div>
    );
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      videoRef.current.pause();
      setIsPlaying(false);
    }
    
    setIsCommenting(true);
    setCommentTimestamp(newTime);
  };

  const formatTime = (timeInSeconds: number) => {
    const m = Math.floor(timeInSeconds / 60);
    const s = Math.floor(timeInSeconds % 60);
    const ms = Math.floor((timeInSeconds % 1) * 100);
    return `${m}:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const submitComment = () => {
    if (!commentText.trim()) return;
    
    const newComment = {
      id: `c-${Date.now()}`,
      author: { name: 'External Client', avatar: 'CL' },
      text: commentText,
      timestamp: new Date().toISOString(),
      videoTime: commentTimestamp
    };

    const currentComments = approval.comments || [];
    updateApproval(approval.id, { comments: [...currentComments, newComment] });
    
    setCommentText('');
    setIsCommenting(false);
  };

  const handleDecision = (decision: 'Approved' | 'Changes Requested' | 'Rejected') => {
    updateApproval(approval.id, { status: decision });
    setHasActed(decision);
  };

  if (hasActed) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg w-full text-center border border-slate-100">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Thank You!</h1>
          <p className="text-slate-500 mb-8">
            Your decision (<span className="font-semibold text-slate-800">{hasActed}</span>) has been recorded and synced to the team. You can safely close this window.
          </p>
        </div>
      </div>
    );
  }

  // Find comments with timestamps
  const timedComments = (approval.comments || []).filter(c => c.videoTime !== undefined);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div>
          <h1 className="font-bold text-lg text-white">Review Request</h1>
          <p className="text-xs text-slate-400">{approval.campaign} • {approval.title}</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary" onClick={() => handleDecision('Rejected')} className="bg-slate-800 text-white hover:bg-slate-700 hover:text-white border-none">
            <XCircle size={16} className="mr-2" /> Reject
          </Button>
          <Button variant="secondary" onClick={() => handleDecision('Changes Requested')} className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border-none">
            <MessageSquare size={16} className="mr-2" /> Request Revision
          </Button>
          <Button variant="primary" onClick={() => handleDecision('Approved')} className="bg-emerald-500 hover:bg-emerald-600 text-white border-none shadow-lg shadow-emerald-500/20">
            <CheckCircle size={16} className="mr-2" /> Approve
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Player Area */}
        <div className="flex-1 flex flex-col bg-black relative p-6">
          <div className="flex-1 flex items-center justify-center relative rounded-xl overflow-hidden bg-slate-900 ring-1 ring-slate-800">
            <video 
              ref={videoRef}
              src="https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4" 
              className="w-full h-full object-contain cursor-pointer"
              onClick={togglePlay}
              onEnded={() => setIsPlaying(false)}
            />
            
            {/* Play/Pause Overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-20 h-20 bg-indigo-600/90 rounded-full flex items-center justify-center backdrop-blur-sm shadow-2xl">
                  <Play size={32} className="text-white ml-2" />
                </div>
              </div>
            )}
          </div>

          {/* Custom Controls */}
          <div className="mt-6 bg-slate-900 rounded-xl p-4 ring-1 ring-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">{formatTime(currentTime)}</span>
              <span className="text-xs font-mono text-slate-500">{formatTime(duration)}</span>
            </div>
            
            {/* Timeline */}
            <div 
              className="h-4 bg-slate-800 rounded-full relative cursor-pointer group"
              onClick={handleTimelineClick}
            >
              <div 
                className="absolute top-0 left-0 bottom-0 bg-indigo-500 rounded-full"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
              
              {/* Comment Pins */}
              {timedComments.map(c => (
                <div 
                  key={c.id}
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-amber-400 rounded-full shadow-lg border-2 border-slate-900 z-10 hover:scale-150 transition-transform"
                  style={{ left: `calc(${(c.videoTime! / duration) * 100}% - 6px)` }}
                  title={`Comment by ${c.author.name}`}
                />
              ))}

              {/* Hover scrubber */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-full pointer-events-none" />
            </div>

            <div className="mt-4 flex justify-between items-center">
              <button onClick={togglePlay} className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors">
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
              
              <button 
                onClick={() => {
                  if (videoRef.current) {
                    videoRef.current.pause();
                    setIsPlaying(false);
                    setIsCommenting(true);
                    setCommentTimestamp(currentTime);
                  }
                }}
                className="text-sm font-medium text-slate-300 hover:text-white flex items-center bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-colors"
              >
                <MessageSquare size={16} className="mr-2" /> Leave Comment at {formatTime(currentTime)}
              </button>
            </div>
          </div>
        </div>

        {/* Comments Sidebar */}
        <div className="w-96 bg-slate-900 border-l border-slate-800 flex flex-col shadow-2xl z-10">
          <div className="p-4 border-b border-slate-800">
            <h3 className="font-bold text-white flex items-center">
              <MessageSquare size={16} className="mr-2 text-indigo-400" /> Comments & Feedback
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-4">
            {/* Active Commenting State */}
            {isCommenting && (
              <div className="bg-indigo-900/30 border border-indigo-500/50 rounded-xl p-4 shadow-lg animate-in fade-in slide-in-from-top-4">
                <div className="flex items-center text-xs text-indigo-300 mb-3 font-mono bg-indigo-950/50 inline-block px-2 py-1 rounded">
                  <Clock size={12} className="inline mr-1" /> {formatTime(commentTimestamp)}
                </div>
                <textarea
                  autoFocus
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  placeholder="Type your feedback for this frame..."
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 min-h-[100px] resize-none"
                />
                <div className="flex justify-end space-x-2 mt-3">
                  <button onClick={() => setIsCommenting(false)} className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors">
                    Cancel
                  </button>
                  <button onClick={submitComment} className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-lg transition-colors flex items-center">
                    <Send size={12} className="mr-1.5" /> Post
                  </button>
                </div>
              </div>
            )}

            {/* Existing Comments */}
            {approval.comments && approval.comments.length > 0 ? (
              approval.comments.map(comment => (
                <div key={comment.id} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white mr-3 shrink-0">
                        {comment.author.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white leading-none">{comment.author.name}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          {new Date(comment.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </p>
                      </div>
                    </div>
                    {comment.videoTime !== undefined && (
                      <button 
                        onClick={() => {
                          if (videoRef.current) {
                            videoRef.current.currentTime = comment.videoTime!;
                            setCurrentTime(comment.videoTime!);
                          }
                        }}
                        className="text-[10px] font-mono text-amber-400 bg-amber-400/10 px-2 py-1 rounded flex items-center hover:bg-amber-400/20 transition-colors"
                      >
                        <Clock size={10} className="mr-1" /> {formatTime(comment.videoTime)}
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{comment.text}</p>
                  
                  <div className="mt-4 pt-3 border-t border-slate-700 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300">Reply</button>
                    <button className="text-xs font-medium text-slate-400 hover:text-white flex items-center">
                      <Check size={12} className="mr-1" /> Resolve
                    </button>
                  </div>
                </div>
              ))
            ) : (
              !isCommenting && (
                <div className="text-center py-10">
                  <MessageSquare size={32} className="mx-auto text-slate-700 mb-3" />
                  <p className="text-sm text-slate-500">No comments yet. Click the timeline to add one.</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
