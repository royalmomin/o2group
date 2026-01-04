
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Briefcase, Clock, ArrowLeft, Send, Upload, CheckCircle, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../services/api';
import { Job, Applicant } from '../types';

export const JobDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [isApplied, setIsApplied] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileData, setFileData] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    // Ideally fetch single job, but fetching all for now as per current api structure
    api.getJobs().then(jobs => {
      const found = jobs.find(j => j.id === id);
      setJob(found || null);
      setLoading(false);
    });
  }, [id]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);

      const reader = new FileReader();
      reader.onloadend = () => {
        setFileData(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!job) return;

    const applicant: Applicant = {
      id: `app_${Date.now()}`,
      name: formData.name,
      email: formData.email,
      appliedFor: job.title,
      company: job.company,
      appliedDate: new Date().toLocaleDateString(),
      status: 'New',
      resumeUrl: fileData || '#'
    };

    try {
      await api.createApplicant(applicant);
      setIsApplied(true);
    } catch (error) {
      alert("Failed to submit application");
    }
  };

  if (loading) return <div className="pt-32 text-center">Loading...</div>;

  if (!job) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif font-bold text-gray-800 mb-4">Job Not Found</h2>
        <p className="text-gray-500 mb-8">The position you are looking for is no longer available or does not exist.</p>
        <Link to="/careers" className="px-6 py-3 bg-o2-primary text-white rounded-lg hover:bg-o2-secondary transition">
          Back to Careers
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6">

        {/* Back Link */}
        <Link to="/careers" className="inline-flex items-center text-gray-500 hover:text-o2-primary mb-8 transition font-medium">
          <ArrowLeft size={18} className="mr-2" /> Back to Jobs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Job Info Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                {job.department}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">{job.title}</h1>

              <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-6">
                <span className="flex items-center"><Briefcase size={16} className="mr-2 text-o2-primary" /> {job.company}</span>
                <span className="flex items-center"><MapPin size={16} className="mr-2 text-o2-primary" /> {job.location}</span>
                <span className="flex items-center"><Clock size={16} className="mr-2 text-o2-primary" /> {job.type}</span>
                <span className="flex items-center text-gray-400">Posted on: {job.postedDate}</span>
              </div>

              <hr className="border-gray-100 my-8" />

              <div className="prose max-w-none text-gray-600">
                <h3 className="text-xl font-bold text-gray-900 mb-4">About the Role</h3>
                <p className="mb-6 leading-relaxed">
                  {job.description}
                </p>

                {job.responsibilities && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Key Responsibilities</h3>
                    <ul className="list-disc pl-5 mb-6 space-y-2">
                      {job.responsibilities.map((res, idx) => (
                        <li key={idx}>{res}</li>
                      ))}
                    </ul>
                  </>
                )}

                {job.requirements && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Requirements</h3>
                    <ul className="list-disc pl-5 mb-6 space-y-2">
                      {job.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Application Form Column */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-28">
              {!isApplied ? (
                <>
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Apply Now</h3>
                  <p className="text-gray-500 text-sm mb-6">Submit your application for {job.title}.</p>

                  <form onSubmit={handleApply} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary outline-none placeholder-gray-400"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary outline-none placeholder-gray-400"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary outline-none placeholder-gray-400"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Resume / CV</label>
                      <label className={`flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer transition ${fileName ? 'border-o2-primary bg-blue-50' : 'border-gray-300 bg-white hover:bg-gray-50'}`}>
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          {fileName ? (
                            <>
                              <FileText className="w-6 h-6 text-o2-primary mb-2" />
                              <p className="text-sm text-o2-primary font-medium truncate max-w-[200px]">{fileName}</p>
                              <p className="text-xs text-gray-500">Click to change</p>
                            </>
                          ) : (
                            <>
                              <Upload className="w-6 h-6 text-gray-400 mb-2" />
                              <p className="text-xs text-gray-500"><span className="font-semibold">Click to upload</span> (PDF, DOCX)</p>
                            </>
                          )}
                        </div>
                        <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                      </label>
                    </div>

                    <div className="pt-2">
                      <button type="submit" className="w-full py-3 bg-o2-primary text-white font-bold rounded-lg hover:bg-o2-secondary transition shadow-md flex justify-center items-center">
                        Submit Application <Send size={16} className="ml-2" />
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Application Sent!</h3>
                  <p className="text-gray-500 text-sm">
                    Thank you for applying to O2 Group. Our HR team will review your profile and get back to you shortly.
                  </p>
                  <button onClick={() => { setIsApplied(false); setFileName(null); }} className="mt-6 text-o2-primary font-medium hover:underline text-sm">
                    Submit another application
                  </button>
                </motion.div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
