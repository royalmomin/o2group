
import React, { useState, useEffect } from 'react';
import { Inquiry } from '../../types';
import { Search, Mail, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

export const InquiriesManager: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = async () => {
      try {
          const data = await api.getInquiries();
          setInquiries(data);
      } catch (error) {
          console.error("Failed to load inquiries", error);
      } finally {
          setLoading(false);
      }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
        try {
            await api.deleteInquiry(id);
            setInquiries(prev => prev.filter(msg => msg.id !== id));
        } catch (error) {
            alert("Error deleting inquiry.");
        }
    }
  };

  const filteredInquiries = inquiries.filter(msg => 
    msg.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    msg.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-gray-900">Inquiries (MySQL)</h1>
        <p className="text-gray-500">View and manage messages from the database.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="relative w-full md:w-80">
                <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"/>
                <input 
                    type="text" 
                    placeholder="Search messages..." 
                    className="bg-white text-gray-900 w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary text-sm placeholder-gray-400"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="text-sm text-gray-500">
                Total: <span className="font-bold text-gray-900">{filteredInquiries.length}</span>
            </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? <div className="p-8 text-center">Loading...</div> : (
          <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Sender</th>
                  <th className="px-6 py-4">Message</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredInquiries.map((msg) => (
                  <tr key={msg.id} className="hover:bg-gray-50 transition group">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 align-top">
                        {msg.date}
                        {msg.status === 'New' && (
                            <span className="block mt-1 text-xs font-bold text-blue-600 uppercase">New</span>
                        )}
                    </td>
                    <td className="px-6 py-4 align-top">
                        <p className="font-bold text-gray-900">{msg.firstName} {msg.lastName}</p>
                        <a href={`mailto:${msg.email}`} className="text-xs text-o2-primary hover:underline flex items-center mt-1">
                            <Mail size={12} className="mr-1"/> {msg.email}
                        </a>
                    </td>
                    <td className="px-6 py-4 align-top">
                        <p className="text-sm text-gray-700 leading-relaxed max-w-lg">{msg.message}</p>
                    </td>
                    <td className="px-6 py-4 text-right align-top">
                        <button 
                            onClick={() => handleDelete(msg.id)}
                            className="p-2 hover:bg-red-50 rounded text-gray-400 hover:text-red-600 transition"
                            title="Delete Message"
                        >
                            <Trash2 size={16} />
                        </button>
                    </td>
                  </tr>
                ))}
              </tbody>
          </table>
          )}
        </div>
        {!loading && filteredInquiries.length === 0 && (
           <div className="p-12 text-center text-gray-500">No inquiries found in database.</div>
        )}
      </div>
    </div>
  );
};
