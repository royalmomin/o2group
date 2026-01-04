
import React, { useState } from 'react';
import { Save, Globe, Mail, Share2, Shield } from 'lucide-react';

export const SettingsManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-gray-900">Site Settings</h1>
        <p className="text-gray-500">Configure global parameters, SEO, and contact information.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-200 overflow-x-auto">
           {['general', 'contact', 'social', 'security'].map(tab => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`px-6 py-4 font-medium text-sm capitalize whitespace-nowrap border-b-2 transition ${activeTab === tab ? 'border-o2-primary text-o2-primary bg-blue-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
             >
               {tab} Settings
             </button>
           ))}
        </div>

        <form onSubmit={handleSave} className="p-8">
           {activeTab === 'general' && (
             <div className="space-y-6 max-w-2xl">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
                   <input type="text" defaultValue="O2 Group Corporate" className="w-full px-4 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"/>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Site Description (SEO)</label>
                   <textarea rows={3} defaultValue="A centralized corporate landing website for O2 Group companies." className="w-full px-4 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"></textarea>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Google Analytics ID</label>
                   <input type="text" defaultValue="G-XXXXXXXXXX" className="w-full px-4 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"/>
                </div>
             </div>
           )}

           {activeTab === 'contact' && (
             <div className="space-y-6 max-w-2xl">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Main Contact Email</label>
                   <input type="email" defaultValue="info@o2group.com" className="w-full px-4 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"/>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Main Phone Number</label>
                   <input type="text" defaultValue="+91 33 1234 5678" className="w-full px-4 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"/>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Headquarters Address</label>
                   <textarea rows={3} defaultValue="123 Industrial Estate, Kolkata, WB" className="w-full px-4 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"></textarea>
                </div>
             </div>
           )}

           <div className="mt-8 pt-6 border-t border-gray-100 flex items-center">
             <button type="submit" className="px-6 py-2 bg-o2-primary text-white font-bold rounded-lg hover:bg-o2-secondary shadow-lg flex items-center">
                <Save size={18} className="mr-2" /> Save Settings
             </button>
             {isSaved && <span className="ml-4 text-green-600 font-medium animate-pulse">Saved successfully!</span>}
           </div>
        </form>
      </div>
    </div>
  );
};
