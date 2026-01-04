
import React, { useState, useEffect } from 'react';
import { Job, Company } from '../../types';
import { Briefcase, MapPin, Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { api } from '../../services/api';

export const JobsManager: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState<Partial<Job>>({
    title: '',
    department: '',
    company: '',
    location: '',
    type: 'Full-time',
    description: '',
    requirements: [],
    responsibilities: []
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
        const [jobsData, companiesData] = await Promise.all([
            api.getJobs(),
            api.getCompanies()
        ]);
        setJobs(jobsData);
        setCompanies(companiesData);
    } catch (e) {
        console.error("Failed to load jobs", e);
    } finally {
        setLoading(false);
    }
  };

  const handleAddNew = () => {
    setEditingId(null);
    setFormData({
        title: '',
        department: '',
        company: companies.length > 0 ? companies[0].name : '',
        location: '',
        type: 'Full-time',
        description: '',
        requirements: [],
        responsibilities: []
    });
    setIsModalOpen(true);
  };

  const handleEdit = (job: Job) => {
    setEditingId(job.id);
    setFormData({ ...job });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this job posting?')) {
      try {
          await api.deleteJob(id);
          setJobs(prev => prev.filter(j => j.id !== id));
      } catch (error) {
          alert('Failed to delete job');
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString().split('T')[0];
    
    try {
        if (editingId) {
            await api.updateJob(editingId, { ...formData, id: editingId, postedDate: jobs.find(j => j.id === editingId)?.postedDate || now } as Job);
        } else {
            const newId = `j${Date.now()}`;
            await api.createJob({
                ...formData as Job,
                id: newId,
                postedDate: now
            });
        }
        await loadData(); // Reload list
        setIsModalOpen(false);
    } catch (error) {
        alert("Error saving job");
    }
  };

  const handleChange = (field: keyof Job, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (loading) return <div>Loading Jobs...</div>;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-gray-900">Job Listings</h1>
          <p className="text-gray-500">Manage openings across all O2 Group companies.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="px-4 py-2 bg-o2-primary text-white rounded-lg hover:bg-o2-secondary transition flex items-center justify-center font-medium shadow-sm"
        >
          <Plus size={18} className="mr-2" /> Post New Job
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                <th className="px-6 py-4">Job Title</th>
                <th className="px-6 py-4">Department & Company</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900">{job.title}</p>
                    <p className="text-xs text-gray-500">Posted: {job.postedDate}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{job.company}</p>
                    <p className="text-xs text-gray-500">{job.department}</p>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center text-sm text-gray-600">
                        <MapPin size={14} className="mr-1 text-gray-400"/> {job.location}
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded text-xs font-medium ${
                         job.type === 'Full-time' ? 'bg-blue-50 text-blue-700' : 
                         job.type === 'Part-time' ? 'bg-orange-50 text-orange-700' : 'bg-gray-100 text-gray-700'
                     }`}>
                        {job.type}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <div className="flex items-center justify-end space-x-2">
                        <button 
                            onClick={() => handleEdit(job)}
                            className="p-2 hover:bg-blue-50 rounded text-gray-500 hover:text-blue-600 transition"
                        >
                            <Edit size={16} />
                        </button>
                        <button 
                            onClick={() => handleDelete(job.id)}
                            className="p-2 hover:bg-red-50 rounded text-gray-500 hover:text-red-600 transition"
                        >
                            <Trash2 size={16} />
                        </button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
        </table>
        {jobs.length === 0 && (
           <div className="p-8 text-center text-gray-500">No jobs posted yet.</div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
             <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
                <h2 className="text-xl font-bold text-gray-900">{editingId ? 'Edit Job' : 'Post New Job'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
             </div>
             
             <form onSubmit={handleSave} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                        <input type="text" required value={formData.title} onChange={(e) => handleChange('title', e.target.value)} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                        <input type="text" required value={formData.department} onChange={(e) => handleChange('department', e.target.value)} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"/>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                        <select 
                            value={formData.company} 
                            onChange={(e) => handleChange('company', e.target.value)}
                            className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"
                        >
                            <option value="">Select Company</option>
                            {companies.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input type="text" required value={formData.location} onChange={(e) => handleChange('location', e.target.value)} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"/>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
                    <select value={formData.type} onChange={(e) => handleChange('type', e.target.value)} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary">
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea rows={4} value={formData.description} onChange={(e) => handleChange('description', e.target.value)} className="w-full px-3 py-2 bg-white text-gray-900 border rounded-lg focus:ring-o2-primary"></textarea>
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-200">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg mr-3">Cancel</button>
                    <button type="submit" className="px-6 py-2 bg-o2-primary text-white font-bold rounded-lg hover:bg-o2-secondary flex items-center"><Save size={18} className="mr-2" /> Save Job</button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};
