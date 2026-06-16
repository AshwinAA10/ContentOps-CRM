import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Key } from 'lucide-react';
import { useToast } from '../components/ui/Toast';

export const Settings: React.FC = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('General');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast('Settings saved successfully', 'success');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Configure your ContentOps CRM preferences.</p>
      </div>

      <div className="flex-1 bg-white rounded-2xl border border-premium-border shadow-premium-sm flex overflow-hidden">
        {/* Settings Sidebar */}
        <div className="w-64 border-r border-premium-border bg-slate-50 p-4 space-y-1">
          <button onClick={() => setActiveTab('General')} className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'General' ? 'bg-white text-indigo-600 shadow-sm border border-premium-border' : 'text-slate-600 hover:bg-white hover:text-slate-900'}`}>
            <SettingsIcon size={18} />
            <span>General</span>
          </button>
          <button onClick={() => { setActiveTab('Notifications'); toast('Notifications settings', 'info'); }} className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'Notifications' ? 'bg-white text-indigo-600 shadow-sm border border-premium-border' : 'text-slate-600 hover:bg-white hover:text-slate-900'}`}>
            <Bell size={18} />
            <span>Notifications</span>
          </button>
          <button onClick={() => { setActiveTab('Privacy'); toast('Privacy settings', 'info'); }} className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'Privacy' ? 'bg-white text-indigo-600 shadow-sm border border-premium-border' : 'text-slate-600 hover:bg-white hover:text-slate-900'}`}>
            <Shield size={18} />
            <span>Privacy & Security</span>
          </button>
          <button onClick={() => { setActiveTab('Integrations'); toast('Integrations settings', 'info'); }} className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'Integrations' ? 'bg-white text-indigo-600 shadow-sm border border-premium-border' : 'text-slate-600 hover:bg-white hover:text-slate-900'}`}>
            <Key size={18} />
            <span>Integrations</span>
          </button>
        </div>

        {/* Settings Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <h2 className="text-xl font-bold text-slate-900 mb-6">General Preferences</h2>
          
          <form onSubmit={handleSave} className="max-w-2xl space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Workspace Name</label>
              <input 
                type="text" 
                defaultValue="Acme Corp"
                className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Default Timezone</label>
              <select className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white">
                <option>Pacific Time (US & Canada)</option>
                <option>Eastern Time (US & Canada)</option>
                <option>London (GMT)</option>
                <option>Europe/Paris (CET)</option>
              </select>
            </div>

            <div className="pt-6 border-t border-slate-200">
              <button type="submit" className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-premium-sm font-medium transition-all">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
