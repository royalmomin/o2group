
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Company, Job, Applicant } from '../../types';
import { Building2, Users, Briefcase, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';
import { api, ApiMode } from '../../services/api';

export const DashboardHome: React.FC = () => {
  const navigate = useNavigate();
  const [dbMode, setDbMode] = useState<ApiMode>('live');

  const [companies, setCompanies] = useState<Company[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [companiesData, jobsData, applicantsData] = await Promise.all([
          api.getCompanies(),
          api.getJobs(),
          api.getApplicants()
        ]);

        setCompanies(companiesData);
        setJobs(jobsData);
        setApplicants(applicantsData);
        setDbMode(api.getMode());
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const stats = [
    { label: 'Total Companies', value: companies.length, icon: Building2, color: 'bg-blue-500' },
    { label: 'Active Job Posts', value: jobs.length, icon: Briefcase, color: 'bg-green-500' },
    { label: 'Total Applications', value: applicants.length, icon: Users, color: 'bg-purple-500' },
  ];

  const recentApplicants = applicants
    .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()) // Sort by date desc (mock date parsing might be needed if format is localized)
    .slice(0, 5); // Take top 5

  if (loading) return <div>Loading Dashboard...</div>;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h1 className="text-2xl font-serif font-bold text-gray-900">Dashboard Overview</h1>

        {/* Connection Status Indicator */}
        <div className={`flex items-center px-4 py-2 rounded-full text-sm font-bold border ${dbMode === 'live'
          ? 'bg-green-50 text-green-700 border-green-200'
          : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}>
          {dbMode === 'live' ? (
            <><ShieldCheck size={16} className="mr-2" /> Live MySQL Connected</>
          ) : (
            <><AlertTriangle size={16} className="mr-2" /> Demo Mode (LocalStorage)</>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                  <Icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
                </div>
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              </div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Recent Applications Mockup */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Recent Applications</h3>
            <button className="text-sm text-o2-primary hover:text-o2-secondary font-medium">View All</button>
          </div>
          <div className="divide-y divide-gray-100">
            {recentApplicants.length > 0 ? (
              recentApplicants.map((app) => (
                <div key={app.id} className="px-6 py-4 flex items-center hover:bg-gray-50 transition">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold mr-4 shrink-0">
                    {app.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{app.name}</p>
                    <p className="text-xs text-gray-500 truncate">Applied for {app.appliedFor}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ml-2 whitespace-nowrap ${app.status === 'New' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                    {app.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-gray-500 text-sm">No recent applications found.</div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/admin/jobs')}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition flex items-center"
            >
              <span className="w-8 h-8 rounded bg-green-100 text-green-600 flex items-center justify-center mr-3 font-bold">+</span>
              <div>
                <p className="font-medium text-gray-900">Post a New Job</p>
                <p className="text-xs text-gray-500">Create a vacancy for any company</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/admin/companies')}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition flex items-center"
            >
              <span className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center mr-3 font-bold">C</span>
              <div>
                <p className="font-medium text-gray-900">Manage Companies</p>
                <p className="text-xs text-gray-500">Edit entities and descriptions</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/admin/md-profile')}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition flex items-center"
            >
              <span className="w-8 h-8 rounded bg-purple-100 text-purple-600 flex items-center justify-center mr-3 font-bold">M</span>
              <div>
                <p className="font-medium text-gray-900">Update MD Message</p>
                <p className="text-xs text-gray-500">Edit memorial section content</p>
              </div>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
