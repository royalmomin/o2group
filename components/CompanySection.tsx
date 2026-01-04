import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Company } from '../types';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

export const CompanySection: React.FC = () => {
  const [companies, setCompanies] = React.useState<Company[]>([]);

  React.useEffect(() => {
    api.getCompanies().then(setCompanies);
  }, []);
  return (
    <section className="py-24 bg-white" id="companies">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-widest text-o2-primary uppercase mb-3">Our Ecosystem</h2>
          <h3 className="text-4xl font-serif font-bold text-gray-900">Diverse Excellence, Unified Vision</h3>
        </div>

        <div className="space-y-24">
          {companies.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2">
                <div className="relative group rounded-xl overflow-hidden shadow-2xl">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={company.imageUrl}
                      alt={company.name}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-o2-primary/20 group-hover:bg-transparent transition-colors duration-300" />

                  <div className="absolute top-4 left-4 flex gap-2">
                    {company.tags?.map(tag => (
                      <span key={tag} className="bg-white/90 backdrop-blur text-o2-dark text-xs font-bold px-3 py-1 rounded-full uppercase shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2">
                <h4 className="text-3xl font-serif font-bold text-gray-900 mb-4">{company.name}</h4>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {company.shortDescription}
                </p>
                <div className="flex items-center">
                  {company.externalLink ? (
                    <a
                      href={company.externalLink}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center text-o2-primary font-bold hover:text-o2-secondary transition-colors"
                    >
                      Visit Website
                      <ExternalLink className="ml-2 w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                    </a>
                  ) : (
                    <Link
                      to={`/company/${company.slug}`}
                      className="group inline-flex items-center text-o2-primary font-bold hover:text-o2-secondary transition-colors"
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
