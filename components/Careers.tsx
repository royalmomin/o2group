
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Job, Applicant } from '../types';
import { MapPin, Briefcase, Clock, ChevronRight, Upload, X, CheckCircle, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const Careers: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Generic App Form State
  const [appName, setAppName] = useState('');
  const [appEmail, setAppEmail] = useState('');
  const [appPhone, setAppPhone] = useState('');

  useEffect(() => {
    api.getJobs()
      .then(data => setJobs(data))
      .catch(err => console.error(err));
  }, []);

  const handleGeneralApply = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const applicant: Applicant = {
        id: `gen_app_${Date.now()}`,
        name: appName,
        email: appEmail,
        appliedFor: 'General Application',
        company: 'O2 Group (General)',
        appliedDate: new Date().toLocaleDateString(),
        status: 'New',
        resumeUrl: '#'
    };

    try {
        await api.createApplicant(applicant);
        setIsSuccess(true);
        setAppName('');
        setAppEmail('');
        setAppPhone('');
        
        setTimeout(() => {
          setIsSuccess(false);
          setIsResumeModalOpen(false);
        }, 3000);
    } catch (error) {
        alert("Error submitting application");
    }
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Join the O2 Family</h1>
          <p className="text-lg text-gray-600">
            Be part of a legacy that spans generations. We are always looking for passionate individuals to drive innovation across our diverse sectors.
          </p>
        </div>

        {/* Header indicating open positions */}
        <div className="max-w-4xl mx-auto mb-8">
            <h2 className="text-2xl font-serif font-bold text-gray-800 border-b border-gray-200 pb-4">
                Current Openings
            </h2>
        </div>

        {/* Job List */}
        <div className="grid gap-6 max-w-4xl mx-auto">
          {jobs.map(job => (
            <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center group">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-o2-primary transition-colors">{job.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center"><Briefcase size={14} className="mr-1" /> {job.company}</span>
                  <span className="flex items-center"><MapPin size={14} className="mr-1" /> {job.location}</span>
                  <span className="flex items-center"><Clock size={14} className="mr-1" /> {job.type}</span>
                </div>
              </div>
              <Link 
                to={`/careers/${job.id}`}
                className="px-6 py-2 bg-o2-light text-o2-primary font-bold rounded-lg hover:bg-o2-primary hover:text-white transition flex items-center whitespace-nowrap"
              >
                Details <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>
          ))}
          
          {jobs.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No positions currently open. Please check back later.
            </div>
          )}
        </div>

        {/* General Application CTA */}
        <div className="mt-20 bg-o2-primary rounded-2xl p-8 md:p-12 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-4">Don't see a fit?</h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              We are growing fast. Submit your resume to our general talent pool and we will reach out when a suitable opportunity arises.
            </p>
            <button 
              onClick={() => setIsResumeModalOpen(true)}
              className="px-8 py-3 bg-white text-o2-primary font-bold rounded-full hover:bg-o2-accent hover:text-white transition inline-flex items-center"
            >
              <Upload size={18} className="mr-2" /> Upload Resume
            </button>
          </div>
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>
      </div>

      {/* Resume Upload Modal */}
      <AnimatePresence>
        {isResumeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsResumeModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative z-10 overflow-hidden"
            >
              <button 
                onClick={() => setIsResumeModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition"
              >
                <X size={20} />
              </button>

              <div className="p-8">
                {!isSuccess ? (
                  <>
                    <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">Join Our Talent Pool</h2>
                    <p className="text-gray-500 mb-6 text-sm">Submit your CV and we'll contact you for future opportunities.</p>
                    
                    <form onSubmit={handleGeneralApply} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input 
                            type="text" 
                            required 
                            className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary outline-none placeholder-gray-400" 
                            placeholder="John Doe" 
                            value={appName}
                            onChange={(e) => setAppName(e.target.value)}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                          <input 
                            type="email" 
                            required 
                            className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary outline-none placeholder-gray-400" 
                            placeholder="john@example.com" 
                            value={appEmail}
                            onChange={(e) => setAppEmail(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                          <input 
                            type="tel" 
                            required 
                            className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary outline-none placeholder-gray-400" 
                            placeholder="+91 98765 43210" 
                            value={appPhone}
                            onChange={(e) => setAppPhone(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Resume / CV</label>
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-white hover:bg-gray-50 transition">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 text-gray-400 mb-2" />
                            <p className="text-sm text-gray-500"><span className="font-semibold text-o2-primary">Click to upload</span> or drag and drop</p>
                            <p className="text-xs text-gray-400 mt-1">PDF, DOCX (Max 5MB)</p>
                          </div>
                          <input type="file" className="hidden" accept=".pdf,.doc,.docx" required />
                        </label>
                      </div>

                      <button type="submit" className="w-full py-3 bg-o2-primary text-white font-bold rounded-lg hover:bg-o2-secondary transition shadow-md flex justify-center items-center mt-2">
                        Submit Application <Send size={16} className="ml-2" />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                    <p className="text-gray-500">Your resume has been added to our database.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
