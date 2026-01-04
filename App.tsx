
import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate, useParams } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CompanySection } from './components/CompanySection';
import { MDMemorial } from './components/MDMemorial';
import { ProductShowcase } from './components/ProductShowcase';
import { O2TeaPage } from './components/company-pages/O2TeaPage';
import { Careers } from './components/Careers';
import { JobDetail } from './components/JobDetail';
import { Contact } from './components/Contact';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { api } from './services/api';
import { Company } from './types';
import { ExternalLink, MapPin, Mail, Phone, ArrowLeft, Globe } from 'lucide-react';

// Admin Components
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { ForgotPassword } from './components/admin/ForgotPassword';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Home = () => (
  <>
    <Hero />
    <CompanySection />
    <MDMemorial />
  </>
);

const CompanyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCompanies().then(companies => {
      const found = companies.find(c => c.slug === slug);
      setCompany(found || null);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="pt-32 text-center min-h-screen">Loading...</div>;
  if (!company) return <div className="pt-32 text-center min-h-screen">Company not found.</div>;

  // Custom Page for O2 Tea
  if (company.slug === 'o2-tea') {
    return <O2TeaPage company={company} />;
  }

  return (
    <div className="bg-white">
      <div className="relative h-[40vh] md:h-[60vh] bg-o2-dark overflow-hidden">
        <img
          src={company.imageUrl}
          alt={company.name}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-o2-dark to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">{company.name}</h1>
            <div className="flex flex-wrap gap-2">
              {company.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-o2-accent text-white text-xs font-bold uppercase rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 border-b pb-2">About the Entity</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {company.fullDescription || company.shortDescription}
            </p>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h3 className="text-xl font-bold mb-4">Core Focus</h3>
              <p className="text-gray-600">
                As part of the O2 Group, {company.name} adheres to the highest standards of quality and service.
                We are committed to ethical growth and community engagement in our sector.
              </p>
            </div>

            <ProductShowcase companyId={company.id} companyName={company.name} />
          </div>

          <div className="lg:col-span-1">
            <div className="bg-o2-primary text-white p-8 rounded-2xl shadow-xl sticky top-28">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <MapPin className="mr-3 text-o2-accent shrink-0" size={20} />
                  <span className="text-sm opacity-90">{company.contact?.address || 'N/A'}</span>
                </li>
                <li className="flex items-center">
                  <Phone className="mr-3 text-o2-accent shrink-0" size={20} />
                  <span className="text-sm opacity-90">{company.contact?.phone || 'N/A'}</span>
                </li>
                <li className="flex items-center">
                  <Mail className="mr-3 text-o2-accent shrink-0" size={20} />
                  <a href={`mailto:${company.contact?.email}`} className="text-sm opacity-90 hover:underline">{company.contact?.email || 'N/A'}</a>
                </li>
              </ul>

              {company.externalLink && (
                <a
                  href={company.externalLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 w-full flex items-center justify-center py-3 bg-white text-o2-primary font-bold rounded-lg hover:bg-gray-100 transition"
                >
                  Visit Website <Globe size={18} className="ml-2" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PublicLayout = ({ children }: { children?: React.ReactNode }) => (
  <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-white">
    <Navbar />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
  </div>
);

const RequireAuth = ({ children }: { children?: React.ReactNode }) => {
  const [user, setUser] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    // @ts-ignore
    const unsubscribe = window.auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-white text-gray-900">Connecting...</div>;

  return user ? <>{children}</> : <Navigate to="/admin/login" replace />;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/forgot-password" element={<ForgotPassword />} />

        <Route path="/admin/*" element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        } />

        <Route path="*" element={
          <PublicLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/careers/:id" element={<JobDetail />} />
              <Route path="/company/:slug" element={<CompanyDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<div className="p-20 text-center font-serif text-2xl">404 - Page Not Found</div>} />
            </Routes>
          </PublicLayout>
        } />
      </Routes>
    </Router>
  );
};

export default App;
