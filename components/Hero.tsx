import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { api } from '../services/api';
import { Company } from '../types';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    // Fetch companies
    api.getCompanies().then(data => {
      setCompanies(data);
    });
  }, []);

  useEffect(() => {
    if (companies.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % companies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [companies]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % companies.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? companies.length - 1 : prev - 1));

  if (companies.length === 0) return null; // or loading spinner

  return (
    <div className="relative h-screen w-full overflow-hidden bg-o2-dark">
      <AnimatePresence mode='wait'>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          {/* Background Image with Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${companies[currentIndex].bannerUrl || companies[currentIndex].imageUrl})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <motion.span
              key={`sub-${currentIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-o2-accent uppercase border border-o2-accent/50 rounded"
            >
              O2 Group Companies
            </motion.span>
            <motion.h1
              key={`head-${currentIndex}`}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-7xl font-serif text-white font-bold leading-tight mb-6"
            >
              {companies[currentIndex].name}
            </motion.h1>
            <motion.p
              key={`desc-${currentIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg md:text-xl text-gray-200 mb-8 font-light max-w-2xl"
            >
              {companies[currentIndex].shortDescription}
            </motion.p>

            <motion.div
              key={`btn-${currentIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              {companies[currentIndex].externalLink ? (
                <a
                  href={companies[currentIndex].externalLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-8 py-3 bg-o2-primary text-white rounded-full font-semibold hover:bg-o2-secondary transition-colors"
                >
                  Visit Website <ChevronRight className="ml-2" size={20} />
                </a>
              ) : (
                <Link
                  to={`/company/${companies[currentIndex].slug}`}
                  className="inline-flex items-center px-8 py-3 bg-o2-primary text-white rounded-full font-semibold hover:bg-o2-secondary transition-colors"
                >
                  Explore Company <ChevronRight className="ml-2" size={20} />
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-10 right-10 flex space-x-4">
        <button onClick={prevSlide} className="p-3 rounded-full border border-white/30 text-white hover:bg-white hover:text-o2-dark transition">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className="p-3 rounded-full border border-white/30 text-white hover:bg-white hover:text-o2-dark transition">
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-10 left-10 md:left-20 flex space-x-3">
        {companies.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-12 bg-o2-accent' : 'w-4 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};
