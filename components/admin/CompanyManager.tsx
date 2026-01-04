
import React, { useState, useEffect } from 'react';
import { Company } from '../../types';
import { Edit, Eye, Link as LinkIcon, Plus, X, Save, Upload } from 'lucide-react';
import { api } from '../../services/api';
import { ProductList } from './ProductList';

export const CompanyManager: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState<Partial<Company>>({
    name: '',
    slug: '',
    tags: [],
    shortDescription: '',
    imageUrl: '',
    bannerUrl: '',
    externalLink: '',
    contact: { address: '', phone: '', email: '' }
  });
  const [tagInput, setTagInput] = useState('');

  // Fetch from Backend
  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    try {
      const data = await api.getCompanies();
      setCompanies(data);
    } catch (error) {
      console.error("Failed to load companies", error);
      // Fallback to empty or show error
    } finally {
      setLoading(false);
    }
  };



  const handleEdit = (company: Company) => {
    setEditingId(company.id);
    setFormData({ ...company });
    setTagInput(company.tags.join(', '));
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const processedTags = tagInput.split(',').map(t => t.trim()).filter(t => t !== '');

    const companyData = {
      ...formData,
      tags: processedTags
    } as Company;

    try {
      if (editingId) {
        await api.updateCompany(editingId, companyData);
      } else {
        const newId = `c${Date.now()}`;
        await api.createCompany({ ...companyData, id: newId });
      }
      await loadCompanies(); // Refresh list
      setIsModalOpen(false);
    } catch (error) {
      alert("Error saving company. Ensure backend is running.");
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContactChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      contact: { ...prev.contact!, [field]: value }
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, bannerUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) return <div>Loading Companies from Database...</div>;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-gray-900">Companies</h1>
          <p className="text-gray-500">Manage all O2 Group entities via MySQL Database.</p>
        </div>

      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                <th className="px-6 py-4">Company Name</th>
                <th className="px-6 py-4">Industry / Tags</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {companies.map((company) => (
                <tr key={company.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-10 w-16 bg-gray-200 rounded overflow-hidden flex-shrink-0 mr-4">
                        <img src={company.imageUrl} alt="" className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{company.name}</p>
                        <p className="text-xs text-gray-400">/{company.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {company.tags?.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center text-sm text-gray-600">
                      {company.externalLink ? (
                        <>
                          <LinkIcon size={14} className="mr-1 text-blue-500" /> External Link
                        </>
                      ) : (
                        <>
                          <Eye size={14} className="mr-1 text-green-500" /> Landing Page
                        </>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                      Published
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleEdit(company)}
                        className="p-2 hover:bg-blue-50 rounded text-gray-500 hover:text-blue-600 transition"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {companies.length === 0 && (
          <div className="p-8 text-center text-gray-500">No companies found. Add one to get started.</div>
        )}
      </div>

      {/* Edit/Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-gray-900">{editingId ? 'Edit Company' : 'Add New Company'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slug (URL path)</label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => handleChange('slug', e.target.value)}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
                <input
                  type="text"
                  value={formData.shortDescription}
                  onChange={(e) => handleChange('shortDescription', e.target.value)}
                  className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">External Link (Optional)</label>
                  <input
                    type="url"
                    value={formData.externalLink || ''}
                    onChange={(e) => handleChange('externalLink', e.target.value)}
                    placeholder="https://"
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Manufacturing, Healthcare"
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary"
                  />
                </div>
              </div>


              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Thumbnail Image</label>
                  <div className="flex items-center space-x-4">
                    {formData.imageUrl && (
                      <div className="w-20 h-12 bg-gray-100 rounded overflow-hidden border border-gray-200">
                        <img src={formData.imageUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <label className="flex-1 cursor-pointer">
                      <div className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition border-dashed">
                        <Upload size={18} className="text-gray-400 mr-2" />
                        <span className="text-sm text-gray-500">
                          {formData.imageUrl ? 'Change Thumbnail...' : 'Upload Thumbnail...'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                    </label>
                  </div>
                  <p className="mt-2 text-xs text-gray-400 font-medium">
                    Recommended: 800x600px (4:3)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Banner Image (Hero)</label>
                  <div className="flex items-center space-x-4">
                    {formData.bannerUrl && (
                      <div className="w-20 h-12 bg-gray-100 rounded overflow-hidden border border-gray-200">
                        <img src={formData.bannerUrl} alt="Banner" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <label className="flex-1 cursor-pointer">
                      <div className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition border-dashed">
                        <Upload size={18} className="text-gray-400 mr-2" />
                        <span className="text-sm text-gray-500">
                          {formData.bannerUrl ? 'Change Banner...' : 'Upload Banner...'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleBannerUpload}
                          className="hidden"
                        />
                      </div>
                    </label>
                  </div>
                  <p className="mt-2 text-xs text-gray-400 font-medium">
                    Recommended: 1920x1080px (16:9) - Max 10MB
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Phone</label>
                    <input
                      type="text"
                      value={formData.contact?.phone}
                      onChange={(e) => handleContactChange('phone', e.target.value)}
                      className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
                    <input
                      type="email"
                      value={formData.contact?.email}
                      onChange={(e) => handleContactChange('email', e.target.value)}
                      className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-gray-500 mb-1">Address</label>
                    <input
                      type="text"
                      value={formData.contact?.address}
                      onChange={(e) => handleContactChange('address', e.target.value)}
                      className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg mr-3"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-o2-primary text-white font-bold rounded-lg hover:bg-o2-secondary shadow-lg flex items-center"
                >
                  <Save size={18} className="mr-2" /> Save Changes
                </button>
              </div>

            </form>

            {editingId && (
              <div className="px-6 pb-8">
                <ProductList companyId={editingId} />
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
