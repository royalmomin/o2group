import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Company } from '../types';

export const Footer: React.FC = () => {
  const [companies, setCompanies] = React.useState<Company[]>([]);

  React.useEffect(() => {
    api.getCompanies().then(setCompanies);
  }, []);
  return (
    <footer className="bg-o2-dark text-white pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 rounded bg-o2-primary flex items-center justify-center font-bold text-lg text-white">
                O2
              </div>
              <span className="font-serif text-xl font-bold">Group</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering communities and driving innovation across manufacturing, agriculture, healthcare, and education.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-6 text-white">Quick Links</h5>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/" className="hover:text-o2-accent transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-o2-accent transition">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-o2-accent transition">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-o2-accent transition">Contact</Link></li>
              <li><Link to="/admin/login" className="hover:text-o2-accent transition">Admin Login</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-6 text-white">Companies</h5>
            <ul className="space-y-3 text-gray-400">
              {companies.map(company => (
                <li key={company.id}>
                  {company.externalLink ? (
                    <a href={company.externalLink} target="_blank" rel="noopener noreferrer" className="hover:text-o2-accent transition">
                      {company.name}
                    </a>
                  ) : (
                    <Link to={`/company/${company.slug}`} className="hover:text-o2-accent transition">
                      {company.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-6 text-white">Contact</h5>
            <address className="not-italic text-gray-400 text-sm space-y-3">
              <p>Corporate Headquarters</p>
              <p>123 Industrial Estate,</p>
              <p>Kolkata, West Bengal, 700001</p>
              <p className="mt-4"><strong className="text-white">Phone:</strong> +91 33 1234 5678</p>
              <p><strong className="text-white">Email:</strong> info@o2group.example.com</p>
            </address>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} O2 Group. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};