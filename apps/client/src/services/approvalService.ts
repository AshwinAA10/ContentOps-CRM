export interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  text: string;
  timestamp: string;
  videoTime?: number;
}

export interface ContentVersion {
  text: string;
  mediaUrl?: string;
}

export interface ApprovalRequest {
  id: string;
  title: string;
  requester: {
    name: string;
    avatar: string;
  };
  submittedAt: string;
  status: 'Pending' | 'Changes Requested' | 'Approved' | 'Rejected';
  campaign?: string;
  platform: 'LinkedIn' | 'Twitter' | 'Instagram' | 'Blog';
  original: ContentVersion;
  proposed: ContentVersion;
  comments: Comment[];
}

import { useDataStore } from '../store/dataStore';

export const approvalService = {
  getQueue: async (): Promise<ApprovalRequest[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...useDataStore.getState().approvals]);
      }, 400);
    });
  },
  updateApprovalStatus: async (id: string, status: ApprovalRequest['status']): Promise<ApprovalRequest> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        useDataStore.getState().updateApproval(id, { status });
        const updated = useDataStore.getState().approvals.find(a => a.id === id);
        resolve(updated as ApprovalRequest);
      }, 300);
    });
  }
};
