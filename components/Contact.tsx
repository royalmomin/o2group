
import React, { useState } from 'react';
import { Mail, Phone, MapPin, ExternalLink, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Inquiry, Company } from '../types';
import { api } from '../services/api';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);
  const [isError, setIsError] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);

  React.useEffect(() => {
    api.getCompanies().then(setCompanies).catch(console.error);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsError(false);

    // Create new inquiry object
    const newInquiry: Inquiry = {
      id: `msg_${Date.now()}`,
      ...formData,
      date: new Date().toLocaleDateString(),
      status: 'New'
    };

    try {
      await api.submitInquiry(newInquiry);
      setIsSent(true);
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    } catch (error) {
      setIsError(true);
      console.error(error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-o2-primary pt-40 pb-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Whether you have a query about our products, services, or career opportunities, we are here to help.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">

        {/* Contact Form Section */}
        <div className="max-w-5xl mx-auto mb-24">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">

            {/* Info Side */}
            <div className="bg-o2-dark text-white p-12 md:w-2/5 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-2">Get in Touch</h3>
                <p className="text-gray-400 mb-8">Fill out the form and our team will get back to you within 24 hours.</p>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="text-o2-accent mt-1" />
                    <div>
                      <p className="text-sm text-gray-400">Phone</p>
                      <p className="font-medium">+91 33 1234 5678</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail className="text-o2-accent mt-1" />
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <p className="font-medium">info@o2group.example.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <MapPin className="text-o2-accent mt-1" />
                    <div>
                      <p className="text-sm text-gray-400">Headquarters</p>
                      <p className="font-medium">123 Industrial Estate,<br />Kolkata, West Bengal, 700001</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <div className="w-16 h-16 rounded-full bg-o2-primary flex items-center justify-center text-xl font-bold">O2</div>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-12 md:w-3/5">
              {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {isError && <p className="text-red-500 text-sm">Error submitting form. Please check network/server.</p>}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-o2-primary focus:ring-2 focus:ring-o2-primary/20 outline-none transition bg-white text-gray-900 placeholder-gray-400"
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-o2-primary focus:ring-2 focus:ring-o2-primary/20 outline-none transition bg-white text-gray-900 placeholder-gray-400"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-o2-primary focus:ring-2 focus:ring-o2-primary/20 outline-none transition bg-white text-gray-900 placeholder-gray-400"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-o2-primary focus:ring-2 focus:ring-o2-primary/20 outline-none transition bg-white text-gray-900 placeholder-gray-400 resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full py-4 bg-o2-primary text-white font-bold rounded-lg shadow-lg hover:bg-o2-secondary transform hover:-translate-y-1 transition-all duration-200 flex items-center justify-center">
                    Send Message <Send size={18} className="ml-2" />
                  </button>
                </form>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600 mb-8">
                    Thank you for contacting O2 Group. We have received your message and will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="px-6 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Company List (Static for layout preservation) */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Company Directory</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Direct communication channels for each of our group entities.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {companies.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-o2-dark mb-2">{company.name}</h3>
              <p className="text-sm text-o2-primary font-medium mb-6 uppercase tracking-wider">{company.tags && company.tags.length > 0 ? company.tags[0] : 'Company'}</p>

              <div className="space-y-4">
                <div className="flex items-start text-gray-600">
                  <MapPin className="w-5 h-5 mr-3 text-gray-400 mt-1 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{company.contact?.address || 'Address not available'}</span>
                </div>

                <div className="flex items-center text-gray-600">
                  <Phone className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" />
                  <span className="text-sm font-medium">{company.contact?.phone || 'Phone not available'}</span>
                </div>

                <div className="flex items-center text-gray-600">
                  <Mail className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" />
                  <a href={`mailto:${company.contact?.email}`} className="text-sm text-o2-secondary hover:underline">
                    {company.contact?.email || 'Email not available'}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};
