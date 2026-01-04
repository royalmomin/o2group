
import React, { useState, useEffect } from 'react';
import { APPLICANTS } from '../../constants';
import { Applicant } from '../../types';
import { Download, Search, Trash2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { api } from '../../services/api';

export const ApplicantsManager: React.FC = () => {
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadApplicants();
  }, []);

  const loadApplicants = async () => {
    try {
      const data = await api.getApplicants();
      setApplicants(data);
    } catch (error) {
      console.error("Failed to load applicants", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this applicant?')) {
      try {
        await api.deleteApplicant(id);
        await loadApplicants();
      } catch (error) {
        alert("Failed to delete applicant");
      }
    }
  };

  const handleDownload = (applicant: Applicant) => {
    if (applicant.resumeUrl) {
      // Create a link and trigger download
      const link = document.createElement('a');
      link.href = applicant.resumeUrl;
      link.download = `${applicant.name.replace(/\s+/g, '_')}_Resume.pdf`;
      link.target = "_blank"; // Open in new tab if it's a URL
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    // Fallback to generated PDF if no real file
    const doc = new jsPDF();
    // ... (rest of the PDF generation logic, maybe keep it as fallback)
    alert("No uploaded resume found. Generating summary PDF.");


    // -- PDF Design --

    // Header Background
    doc.setFillColor(30, 58, 138); // O2 Primary Blue
    doc.rect(0, 0, 210, 40, 'F');

    // Header Text
    doc.setFontSize(24);
    doc.setTextColor(255, 255, 255);
    doc.setFont('times', 'bold');
    doc.text('O2 Group', 20, 20);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Corporate Recruitment Portal', 20, 28);

    // Applicant Info Section
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text(applicant.name, 20, 60);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(80, 80, 80);
    doc.text(`Email: ${applicant.email}`, 20, 70);
    doc.text(`Application ID: ${applicant.id.toUpperCase()}`, 20, 76);
    doc.text(`Date: ${applicant.appliedDate}`, 20, 82);

    doc.setDrawColor(200, 200, 200);
    doc.line(20, 90, 190, 90);

    // Position Details
    doc.setFontSize(16);
    doc.setTextColor(30, 58, 138);
    doc.setFont('helvetica', 'bold');
    doc.text('Position Details', 20, 105);

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'normal');
    doc.text(`Applied For:`, 20, 115);
    doc.setFont('helvetica', 'bold');
    doc.text(applicant.appliedFor, 50, 115);

    doc.setFont('helvetica', 'normal');
    doc.text(`Company:`, 20, 122);
    doc.setFont('helvetica', 'bold');
    doc.text(applicant.company, 50, 122);

    doc.setFont('helvetica', 'normal');
    doc.text(`Current Status:`, 20, 129);
    doc.setTextColor(
      applicant.status === 'New' ? 0 :
        applicant.status === 'Shortlisted' ? 0 :
          applicant.status === 'Rejected' ? 200 : 0,
      applicant.status === 'Shortlisted' ? 100 : 0,
      0
    ); // Simple color logic
    doc.text(applicant.status, 50, 129);

    // Resume Content (Mock)
    doc.setTextColor(30, 58, 138);
    doc.setFontSize(16);
    doc.text('Resume Summary', 20, 150);

    doc.setTextColor(60, 60, 60);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');

    const summaryText = `Highly motivated professional with a strong background suitable for the ${applicant.appliedFor} role at ${applicant.company}. 

Experience:
- 5+ years of relevant industry experience.
- Proven track record of team leadership and project management.
- Expertise in operational efficiency and strategic planning.

Education:
- Bachelor of Science, University of West Bengal (2018)

Skills:
- Project Management, Data Analysis, Team Leadership, Communication.

(Note: This is a generated placeholder resume for demonstration purposes of the admin portal functionality.)`;

    const splitText = doc.splitTextToSize(summaryText, 170);
    doc.text(splitText, 20, 160);

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text('Generated via O2 Group Admin Portal', 105, 280, { align: 'center' });

    // Save
    doc.save(`${applicant.name.replace(/\s+/g, '_')}_Resume.pdf`);
  };

  const filteredApplicants = applicants.filter(app => {
    return app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.appliedFor.toLowerCase().includes(searchTerm.toLowerCase());
  });

  if (loading) return <div>Loading Applicants...</div>;



  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-gray-900">Job Applicants</h1>
        <p className="text-gray-500">Review and manage candidates for open positions.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search applicants..."
              className="bg-white text-gray-900 w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-o2-primary focus:border-o2-primary text-sm placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                <th className="px-6 py-4">Candidate</th>
                <th className="px-6 py-4">Applied For</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Resume</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredApplicants.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900">{app.name}</p>
                    <p className="text-xs text-gray-500">{app.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{app.appliedFor}</p>
                    <p className="text-xs text-gray-500">{app.company}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {app.appliedDate}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDownload(app)}
                      className="text-o2-primary hover:text-o2-secondary font-medium text-sm flex items-center focus:outline-none hover:underline"
                    >
                      <Download size={14} className="mr-1" /> PDF
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleDelete(app.id)}
                        className="p-1.5 hover:bg-red-50 rounded text-gray-400 hover:text-red-600 transition"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredApplicants.length === 0 && (
          <div className="p-8 text-center text-gray-500">No applicants found matching your criteria.</div>
        )}
      </div>
    </div>
  );
};
