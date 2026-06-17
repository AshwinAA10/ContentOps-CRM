import React, { useState } from 'react';
import { Users, Mail, UserPlus } from 'lucide-react';
import { useDataStore } from '../store/dataStore';

import { useToast } from '../components/ui/Toast';
import { InviteMemberModal } from '../components/team/InviteMemberModal';
import { EditRoleModal } from '../components/team/EditRoleModal';

export const Team: React.FC = () => {
  const { teamMembers, addTeamMember, removeTeamMember, updateTeamMemberRole } = useDataStore();
  const { toast } = useToast();
  
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  
  const [editRoleModalState, setEditRoleModalState] = useState<{isOpen: boolean, memberId: string, memberName: string, currentRole: string}>({
    isOpen: false,
    memberId: '',
    memberName: '',
    currentRole: ''
  });

  const handleInvite = () => {
    setIsInviteModalOpen(true);
  };

  const submitInvite = (data: { name: string; email: string; role: string }) => {
    const newMember = {
      id: `user-${Date.now()}`,
      name: data.name,
      role: data.role,
    };
    addTeamMember(newMember);
    setIsInviteModalOpen(false);
    toast(`Invited ${newMember.name} as ${newMember.role} (${data.email})`, 'success');
  };

  const handleEditRole = (id: string, name: string, currentRole: string) => {
    setEditRoleModalState({
      isOpen: true,
      memberId: id,
      memberName: name,
      currentRole: currentRole
    });
  };

  const submitEditRole = (newRole: string) => {
    updateTeamMemberRole(editRoleModalState.memberId, newRole);
    setEditRoleModalState({ ...editRoleModalState, isOpen: false });
    toast(`Updated ${editRoleModalState.memberName}'s role to ${newRole}`, 'success');
  };

  const handleRemove = (id: string, name: string) => {
    removeTeamMember(id);
    toast(`Removed ${name} from team`, 'info');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] p-8">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Team</h1>
          <p className="text-slate-500 mt-1">Manage team members, roles, and permissions.</p>
        </div>
        <button onClick={handleInvite} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-premium-sm font-medium transition-all flex items-center">
          <UserPlus size={18} className="mr-2" />
          Invite Member
        </button>
      </div>

      <div className="flex-1 overflow-y-auto bg-white rounded-2xl border border-premium-border shadow-premium-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map(member => (
            <div key={member.id} className="p-4 border border-premium-border rounded-xl hover:border-indigo-300 transition-colors bg-slate-50">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-lg">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{member.name}</h3>
                  <p className="text-sm text-slate-500">{member.role}</p>
                </div>
              </div>
              <div className="flex items-center text-sm text-slate-500 mb-4">
                <Mail size={14} className="mr-2" />
                {member.name.toLowerCase()}@example.com
              </div>
              <div className="flex space-x-2">
                <button onClick={() => handleEditRole(member.id, member.name, member.role)} className="flex-1 py-1.5 text-sm font-medium text-slate-600 bg-white border border-premium-border rounded-lg hover:bg-slate-50">
                  Edit Role
                </button>
                <button onClick={() => handleRemove(member.id, member.name)} className="flex-1 py-1.5 text-sm font-medium text-rose-600 bg-rose-50 rounded-lg hover:bg-rose-100">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <InviteMemberModal 
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onSubmit={submitInvite}
      />
      
      <EditRoleModal
        isOpen={editRoleModalState.isOpen}
        onClose={() => setEditRoleModalState({ ...editRoleModalState, isOpen: false })}
        onSubmit={submitEditRole}
        currentRole={editRoleModalState.currentRole}
        memberName={editRoleModalState.memberName}
      />
    </div>
  );
};
