import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Campaign } from '../services/campaignService';
import { Asset } from '@shared/types';
import { ApprovalRequest } from '../services/approvalService';

interface DataState {
  campaigns: Campaign[];
  assets: Asset[];
  approvals: ApprovalRequest[];
  teamMembers: Array<{ id: string; name: string; avatar?: string; role: string }>;
  
  // Actions
  setCampaigns: (campaigns: Campaign[]) => void;
  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (id: string, updates: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;

  setAssets: (assets: Asset[]) => void;
  addAsset: (asset: Asset) => void;
  updateAsset: (id: string, updates: Partial<Asset>) => void;
  deleteAsset: (id: string) => void;

  setApprovals: (approvals: ApprovalRequest[]) => void;
  addApproval: (approval: ApprovalRequest) => void;
  updateApproval: (id: string, updates: Partial<ApprovalRequest>) => void;

  addTeamMember: (member: { id: string; name: string; avatar?: string; role: string }) => void;
  removeTeamMember: (id: string) => void;
  updateTeamMemberRole: (id: string, role: string) => void;
}

const mockCampaigns: Campaign[] = [
  {
    id: 'camp-1',
    name: 'Q3 Enterprise Launch',
    status: 'In Production',
    startDate: '2026-06-01',
    endDate: '2026-07-15',
    budget: 15000,
    spend: 8500,
    platform: 'Cross-platform',
    assetsCount: 24,
    team: ['A', 'B', 'M']
  },
  {
    id: 'camp-2',
    name: 'Summer Brand Refresh',
    status: 'Active',
    startDate: '2026-05-15',
    endDate: '2026-08-30',
    budget: 50000,
    spend: 32000,
    platform: 'Cross-platform',
    assetsCount: 112,
    team: ['S', 'J', 'R', 'T']
  },
  {
    id: 'camp-3',
    name: 'Founder Story Series',
    status: 'Planning',
    startDate: '2026-07-01',
    endDate: '2026-07-28',
    budget: 5000,
    spend: 0,
    platform: 'LinkedIn',
    assetsCount: 0,
    team: ['A', 'J']
  },
  {
    id: 'camp-4',
    name: 'Product Webinar Promo',
    status: 'Review',
    startDate: '2026-06-10',
    endDate: '2026-06-25',
    budget: 2500,
    spend: 2100,
    platform: 'Twitter',
    assetsCount: 12,
    team: ['M', 'R']
  },
  {
    id: 'camp-5',
    name: 'Q2 Performance Report',
    status: 'Completed',
    startDate: '2026-04-01',
    endDate: '2026-04-30',
    budget: 3000,
    spend: 2950,
    platform: 'LinkedIn',
    assetsCount: 8,
    team: ['S']
  }
];

const mockAssets: any[] = [
  { id: '1', name: 'Q3_Campaign_Hero.jpg', type: 'IMAGE', url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', agencyId: '1', ownerId: '1', isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), expirationStatus: 'Archive Soon' },
  { id: '2', name: 'Product_Demo_Final.mp4', type: 'VIDEO', url: 'https://example.com/video', agencyId: '1', ownerId: '1', isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), expirationStatus: '30 Days Left', 
    aiMetadata: {
      people: ['John Doe', 'Jane Smith'],
      objects: ['Laptop', 'Whiteboard', 'Coffee Mug'],
      topics: ['API Endpoints', 'Backend Architecture'],
      speech: ['So when we hit the API endpoint, the response time is cut in half...', 'Make sure the red shirt is in frame.']
    }
  },
  { id: '3', name: 'Brand_Guidelines_2026.pdf', type: 'DOCUMENT', url: 'https://example.com/doc', agencyId: '1', ownerId: '1', isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '4', name: 'Social_Banner_Pack.zip', type: 'DOCUMENT', url: 'https://example.com/doc', agencyId: '1', ownerId: '1', isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), expirationStatus: 'Expired' },
  { id: '5', name: 'CEO_Interview_Raw.mov', type: 'VIDEO', url: 'https://example.com/video', agencyId: '1', ownerId: '1', isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    aiMetadata: {
      people: ['CEO Sarah'],
      objects: ['Microphone', 'Studio Lights'],
      topics: ['Company Vision', 'Q4 Goals'],
      speech: ['Our vision for the next quarter is unprecedented growth...']
    }
  },
];

const mockApprovals: ApprovalRequest[] = [
  {
    id: 'app-1',
    title: 'Q3 Launch Announcement',
    requester: { name: 'Sarah Jenkins', avatar: 'SJ' },
    submittedAt: '2026-06-15T14:30:00Z',
    status: 'Pending',
    campaign: 'Q3 Enterprise Launch',
    platform: 'LinkedIn',
    original: { text: "We are excited to announce our Q3 updates. Lots of new features coming your way. Stay tuned for more info." },
    proposed: { text: "🚀 We are thrilled to unveil the Q3 Enterprise Update!\n\nPacked with powerful new features like automated workflows and AI-driven analytics, this release empowers your team to do more with less.\n\n🔗 Read the full release notes here: [Link]" },
    comments: [
      { id: 'c-1', author: { name: 'Mike Ross', avatar: 'MR' }, text: 'Can we make the intro punchier? The current draft feels a bit dry.', timestamp: '2026-06-15T15:00:00Z' }
    ]
  },
  {
    id: 'app-2',
    title: 'Summer Promo Tweet',
    requester: { name: 'Alex Rivera', avatar: 'AR' },
    submittedAt: '2026-06-16T09:15:00Z',
    status: 'Changes Requested',
    campaign: 'Summer Brand Refresh',
    platform: 'Twitter',
    original: { text: "Summer is here! Get 20% off all plans." },
    proposed: { text: "Summer is officially here! ☀️\n\nTo celebrate, we're giving you 20% off ALL annual plans. Upgrade today and supercharge your workflow.\n\nUse code: SUMMER20 🏖️" },
    comments: [
      { id: 'c-2', author: { name: 'Legal Team', avatar: 'LT' }, text: 'Please add a disclaimer that the code is valid until Aug 31st only.', timestamp: '2026-06-16T10:30:00Z' }
    ]
  },
];

export const useDataStore = create<DataState>()(
  persist(
    (set) => ({
      campaigns: mockCampaigns,
      assets: mockAssets,
      approvals: mockApprovals,
      teamMembers: [
        { id: 'user-1', name: 'Alice', role: 'Admin' },
        { id: 'user-2', name: 'Bob', role: 'Editor' },
        { id: 'user-3', name: 'Charlie', role: 'Creator' },
        { id: 'user-4', name: 'Diana', role: 'Manager' },
      ],

      setCampaigns: (campaigns) => set({ campaigns }),
      addCampaign: (campaign) => set((state) => ({ campaigns: [...state.campaigns, campaign] })),
      updateCampaign: (id, updates) => set((state) => ({
        campaigns: state.campaigns.map((c) => c.id === id ? { ...c, ...updates } : c)
      })),
      deleteCampaign: (id) => set((state) => ({
        campaigns: state.campaigns.filter((c) => c.id !== id)
      })),

      setAssets: (assets) => set({ assets }),
      addAsset: (asset) => set((state) => ({ assets: [...state.assets, asset] })),
      updateAsset: (id, updates) => set((state) => ({
        assets: state.assets.map((a) => a.id === id ? { ...a, ...updates } : a)
      })),
      deleteAsset: (id) => set((state) => ({
        assets: state.assets.filter((a) => a.id !== id)
      })),

      setApprovals: (approvals) => set({ approvals }),
      addApproval: (approval) => set((state) => ({ approvals: [...state.approvals, approval] })),
      updateApproval: (id, updates) => set((state) => ({
        approvals: state.approvals.map((a) => a.id === id ? { ...a, ...updates } : a)
      })),

      addTeamMember: (member) => set((state) => ({ teamMembers: [...state.teamMembers, member] })),
      removeTeamMember: (id) => set((state) => ({ teamMembers: state.teamMembers.filter(m => m.id !== id) })),
      updateTeamMemberRole: (id, role) => set((state) => ({
        teamMembers: state.teamMembers.map(m => m.id === id ? { ...m, role } : m)
      })),
    }),
    {
      name: 'contentops-data-storage', // unique name
    }
  )
);
