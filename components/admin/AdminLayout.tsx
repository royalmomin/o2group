
import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Routes, Route, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  Briefcase,
  LogOut,
  Menu,
  X,
  UserCheck,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { signOut } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { DashboardHome } from './DashboardHome';
import { CompanyManager } from './CompanyManager';
import { MDProfileManager } from './MDProfileManager';
import { JobsManager } from './JobsManager';
import { ApplicantsManager } from './ApplicantsManager';
import { InquiriesManager } from './InquiriesManager';

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginTime] = useState(new Date());
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut((window as any).auth);
      navigate('/admin/login');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Companies', path: '/admin/companies', icon: Building2 },
    { name: 'MD Profile', path: '/admin/md-profile', icon: UserCheck },
    { name: 'Jobs', path: '/admin/jobs', icon: Briefcase },
    { name: 'Applicants', path: '/admin/applicants', icon: Users },
    { name: 'Inquiries', path: '/admin/inquiries', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-900/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-o2-dark text-white transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="h-20 flex items-center px-6 border-b border-gray-700">
            <div className="w-8 h-8 rounded bg-o2-primary flex items-center justify-center font-bold mr-3">O2</div>
            <span className="font-serif text-xl font-bold tracking-wide">Admin Panel</span>
            <button className="ml-auto lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center px-4 py-3 rounded-lg transition-colors group
                    ${isActive ? 'bg-o2-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}
                  `}
                >
                  <Icon size={20} className={`mr-3 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-white'}`} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Profile / Logout */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-gray-600 flex-shrink-0 flex items-center justify-center text-xs">IMG</div>
              <div className="ml-3 overflow-hidden">
                <p className="text-sm font-medium text-white truncate">Admin User</p>
                <p className="text-xs text-gray-500 truncate">admin@o2group.com</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-2 text-sm text-red-400 hover:bg-gray-800 rounded-lg transition"
            >
              <LogOut size={18} className="mr-3" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        {/* Top Header (Mobile only menu trigger + Global Actions) */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6 lg:px-8 shrink-0 z-10">
          <button
            className="p-2 -ml-2 text-gray-600 lg:hidden hover:bg-gray-100 rounded-lg"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center space-x-4 ml-auto">
            <span className="text-sm text-gray-500 hidden sm:inline">
              Last login: Today, {loginTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <a
              href={`${window.location.origin}${window.location.pathname}#/`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-o2-primary hover:text-o2-secondary flex items-center bg-o2-light px-3 py-1 rounded-full"
            >
              View Public Site <ExternalLink size={14} className="ml-1" />
            </a>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6 lg:p-8">
          <Routes>
            <Route path="dashboard" element={<DashboardHome />} />
            <Route path="companies" element={<CompanyManager />} />
            <Route path="md-profile" element={<MDProfileManager />} />
            <Route path="jobs" element={<JobsManager />} />
            <Route path="applicants" element={<ApplicantsManager />} />
            <Route path="inquiries" element={<InquiriesManager />} />
            <Route path="/" element={<Navigate to="dashboard" replace />} />
            <Route path="*" element={<div className="p-10">Module under construction</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};
