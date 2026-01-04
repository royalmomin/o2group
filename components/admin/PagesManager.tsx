
import React, { useState } from 'react';
import { PAGES } from '../../constants';
import { Page } from '../../types';
import { FileText, Edit, Plus, Trash2, Save, X, Globe } from 'lucide-react';

export const PagesManager: React.FC = () => {
  const [pages, setPages] = useState<Page[]>(PAGES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<Page>>({
    title: '',
    slug: '',
    status: 'Draft',
    content: ''
  });

  const handleAddNew = () => {
    setEditingId(null);
    setFormData({
      title: '',
      slug: '',
      status: 'Draft',
      content: ''
    });
    setIsModalOpen(true);
  };

  const handleEdit = (page: Page) => {
    setEditingId(page.id);
    setFormData({ ...page });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this page? This cannot be undone.')) {
      setPages(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    
    if (editingId) {
      setPages(prev => prev.map(p => p.id === editingId ? { ...formData, id: editingId, lastModified: now.toISOString().split('T')[0] } as Page : p));
    } else {
      const newPage: Page = {
        ...formData as Page,
        id: `p${Date.now()}`,
        lastModified: now.toISOString().split('T')[0]
      };
      setPages(prev => [newPage, ...prev]);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-gray-900">Pages</h1>
          <p className="text-gray-500">Create and manage content pages.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="px-4 py-2 bg-o2-primary text-white rounded-lg hover:bg-o2-secondary transition flex items-center justify-center font-medium shadow-sm"
        >
          <Plus size={18} className="mr-2" /> Create New Page
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map(page => (
          <div key={page.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
             <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-lg ${page.status === 'Published' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                   <FileText size={24} />
                </div>
                <div className="flex space-x-2">
                   <button onClick={() => handleEdit(page)} className="p-2 text-gray-400 hover:text-blue-600 transition"><Edit size={16}/></button>
                   <button onClick={() => handleDelete(page.id)} className="p-2 text-gray-400 hover:text-red-600 transition"><Trash2 size={16}/></button>
                </div>
             </div>
             
             <h3 className="text-lg font-bold text-gray-900 mb-1">{page.title}</h3>
             <p className="text-sm text-gray-500 mb-4 font-mono">{page.slug}</p>
             
             <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                <span>Last Modified: {page.lastModified}</span>
                <span className={`px-2 py-1 rounded-full ${page.status === 'Published' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                   {page.status}
                </span>
             </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
             <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
                <h2 className="text-xl font-bold text-gray-900">{editingId ? 'Edit Page' : 'Create Page'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
             </div>
             
             <form onSubmit={handleSave} className="p-6 space-y-6">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Page Title</label>
                   <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"/>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                        <input type="text" required value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary" placeholder="/my-new-page"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as any})} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary">
                            <option value="Draft">Draft</option>
                            <option value="Published">Published</option>
                        </select>
                    </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Content (HTML/Markdown)</label>
                   <textarea rows={8} value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary font-mono text-sm" placeholder="<p>Start writing your content here...</p>"></textarea>
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-200">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg mr-3">Cancel</button>
                    <button type="submit" className="px-6 py-2 bg-o2-primary text-white font-bold rounded-lg hover:bg-o2-secondary flex items-center"><Save size={18} className="mr-2" /> Save Page</button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};
