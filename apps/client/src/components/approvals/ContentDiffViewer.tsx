import React from 'react';
import type { ContentVersion } from '../../services/approvalService';
import { Card } from '../ui/Card';

interface ContentDiffViewerProps {
  original: ContentVersion;
  proposed: ContentVersion;
}

export const ContentDiffViewer: React.FC<ContentDiffViewerProps> = ({ original, proposed }) => {
  return (
    <Card className="flex flex-col h-full bg-white border-premium-border p-0 overflow-hidden">
      <div className="flex border-b border-premium-border bg-slate-50/50">
        <div className="flex-1 p-3 border-r border-premium-border text-xs font-bold text-slate-500 uppercase tracking-wider text-center">
          Original Content
        </div>
        <div className="flex-1 p-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">
          Proposed Changes
        </div>
      </div>
      
      <div className="flex flex-1 overflow-y-auto custom-scrollbar">
        {/* Original */}
        <div className="flex-1 p-6 border-r border-premium-border bg-rose-50/10">
          <div className="prose prose-sm max-w-none text-slate-600 whitespace-pre-wrap font-medium line-through decoration-rose-300 decoration-2">
            {original.text}
          </div>
        </div>
        
        {/* Proposed */}
        <div className="flex-1 p-6 bg-emerald-50/10">
          <div className="prose prose-sm max-w-none text-slate-900 whitespace-pre-wrap font-medium">
            {proposed.text.split('\n').map((line, i) => (
              <span key={i} className="block mb-2">
                {/* We're doing a simple styling for the mock. In a real diff we'd use a diffing library */}
                <span className="bg-emerald-100/50 text-emerald-900 rounded px-1">{line}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};
