
import React, { useState, useEffect } from 'react';
import { MDProfile } from '../../types';
import { Save, UserCheck, Eye, EyeOff, Upload } from 'lucide-react';
import { api } from '../../services/api';

export const MDProfileManager: React.FC = () => {
  const [profile, setProfile] = useState<MDProfile>({
    name: '',
    title: '',
    imageUrl: '',
    memorialMessage: '',
    quote: '',
    isVisible: true
  });
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await api.getMDProfile();
      if (data && data.name) {
        setProfile(data);
      }
    } catch (error) {
      console.error("Error loading profile", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateMDProfile(profile);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (error) {
      alert("Failed to save profile.");
    }
  };

  const handleChange = (field: keyof MDProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('imageUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) return <div>Loading Profile...</div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-gray-900">MD Profile & Memorial</h1>
        <p className="text-gray-500">Manage the memorial section content displayed on the homepage.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Form Column */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSave} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">

            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-gray-900">Edit Content</h3>
              <div className="flex items-center">
                <span className="mr-3 text-sm text-gray-600">Visibility on Homepage:</span>
                <button
                  type="button"
                  onClick={() => handleChange('isVisible', !profile.isVisible)}
                  className={`
                            relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-o2-primary focus:ring-offset-2
                            ${profile.isVisible ? 'bg-green-500' : 'bg-gray-200'}
                        `}
                >
                  <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${profile.isVisible ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
                <span className="ml-2 text-sm font-medium">{profile.isVisible ? 'Visible' : 'Hidden'}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title / Designation</label>
                  <input
                    type="text"
                    value={profile.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Portrait Image</label>
                <div className="flex items-center space-x-4">
                  <label className="cursor-pointer bg-gray-50 border border-gray-300 text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-lg font-medium inline-flex items-center transition">
                    <Upload size={18} className="mr-2" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                  <span className="text-xs text-gray-400">Supported formats: JPG, PNG, WebP (Max 10MB)</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Key Quote</label>
                <textarea
                  rows={2}
                  value={profile.quote}
                  onChange={(e) => handleChange('quote', e.target.value)}
                  className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Memorial Message</label>
                <textarea
                  rows={5}
                  value={profile.memorialMessage}
                  onChange={(e) => handleChange('memorialMessage', e.target.value)}
                  className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                ></textarea>
              </div>

              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                {isSaved && <span className="text-green-600 font-medium animate-pulse">Changes saved successfully!</span>}
                <button type="submit" className="ml-auto px-6 py-3 bg-o2-primary text-white font-bold rounded-lg hover:bg-o2-secondary transition flex items-center">
                  <Save size={18} className="mr-2" /> Save Changes
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-6">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 font-bold text-gray-700 flex items-center">
              <UserCheck size={16} className="mr-2" /> Live Preview
            </div>

            <div className="p-4">
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-4 bg-gray-100">
                {profile.imageUrl && <img src={profile.imageUrl} alt="Preview" className="w-full h-full object-cover" />}
                {!profile.isVisible && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-bold flex items-center px-3 py-1 bg-red-600 rounded-full text-sm">
                      <EyeOff size={14} className="mr-2" /> Hidden
                    </span>
                  </div>
                )}
              </div>

              <h4 className="font-serif font-bold text-xl text-gray-900 leading-tight mb-1">{profile.name}</h4>
              <p className="text-o2-primary text-xs font-bold uppercase mb-3">{profile.title}</p>

              <p className="text-sm text-gray-600 italic mb-3">"{profile.quote}"</p>
              <p className="text-xs text-gray-500 line-clamp-4">{profile.memorialMessage}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
