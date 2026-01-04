import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ExternalLink } from 'lucide-react';
import { api } from '../services/api';
import { Company } from '../types';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Fetch companies for dropdown
    api.getCompanies().then(setCompanies);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4 text-white'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">

        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-3 z-50 group">
          {/* Round Logo Image/Placeholder */}
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20 shadow-lg relative bg-white">
            <img
              src="/o2-logo.jpg"
              alt="O2 Group Logo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <span className={`font-serif text-2xl font-bold tracking-wide leading-none ${scrolled ? 'text-o2-dark' : 'text-white'}`}>
              O2 Group
            </span>
            <span className={`text-[10px] uppercase tracking-widest ${scrolled ? 'text-o2-primary' : 'text-white/80'}`}>
              Est. 1985
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className={`hidden md:flex items-center space-x-8 ${scrolled ? 'text-gray-700' : 'text-white/90'}`}>
          <Link to="/" className="hover:text-o2-secondary transition font-medium">Home</Link>

          <div className="relative group">
            <button
              className="flex items-center hover:text-o2-secondary transition font-medium focus:outline-none"
              onMouseEnter={() => setCompanyDropdownOpen(true)}
              onClick={() => setCompanyDropdownOpen(!companyDropdownOpen)}
            >
              Our Companies <ChevronDown size={16} className="ml-1" />
            </button>

            {/* Dropdown */}
            <div
              className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-md py-2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 text-gray-800"
              onMouseLeave={() => setCompanyDropdownOpen(false)}
            >
              {companies.map((company) => (
                <div key={company.id}>
                  {company.externalLink ? (
                    <a href={company.externalLink} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 hover:bg-gray-100 flex items-center justify-between">
                      {company.name} <ExternalLink size={14} className="text-gray-400" />
                    </a>
                  ) : (
                    <Link to={`/company/${company.slug}`} className="block px-4 py-2 hover:bg-gray-100">
                      {company.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Link to="/careers" className="hover:text-o2-secondary transition font-medium">Careers</Link>
          <Link to="/about" className="hover:text-o2-secondary transition font-medium">About Us</Link>

          <Link
            to="/contact"
            className={`px-5 py-2 rounded-full font-semibold transition ${scrolled
              ? 'bg-o2-primary text-white hover:bg-o2-secondary'
              : 'bg-white text-o2-primary hover:bg-gray-100'
              }`}
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden z-50">
          <button onClick={toggleMenu} className={`${scrolled ? 'text-o2-dark' : 'text-white'} focus:outline-none`}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-o2-dark/95 z-40 transform transition-transform duration-300 flex flex-col items-center justify-center space-y-8 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <Link to="/" onClick={toggleMenu} className="text-2xl text-white font-serif">Home</Link>
        <Link to="/careers" onClick={toggleMenu} className="text-2xl text-white font-serif">Careers</Link>
        <Link to="/about" onClick={toggleMenu} className="text-2xl text-white font-serif">About Us</Link>
        <Link to="/contact" onClick={toggleMenu} className="text-2xl text-white font-serif">Contact</Link>
        <div className="text-white/50 text-sm font-sans uppercase tracking-widest mt-4">Companies</div>
        <div className="text-white/50 text-sm font-sans uppercase tracking-widest mt-4">Companies</div>
        {companies.map(c => (
          c.externalLink ? (
            <a key={c.id} href={c.externalLink} target="_blank" rel="noreferrer" className="text-xl text-white font-serif flex items-center">
              {c.name} <ExternalLink size={16} className="ml-2" />
            </a>
          ) : (
            <Link key={c.id} to={`/company/${c.slug}`} onClick={toggleMenu} className="text-xl text-white font-serif">
              {c.name}
            </Link>
          )
        ))}
      </div>
    </nav>
  );
};