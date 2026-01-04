
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { api } from '../services/api';
import { MDProfile } from '../types';

export const MDMemorial: React.FC = () => {
  const [data, setData] = useState<MDProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getMDProfile()
      .then(profile => setData(profile))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;
  if (!data || !data.isVisible) return null;

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row">
            
            {/* Portrait Image */}
            <div className="md:w-5/12 relative group">
              <div className="aspect-[3/4] md:h-full relative overflow-hidden bg-gray-900">
                 <img 
                   src={data.imageUrl} 
                   alt={data.name}
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                 />
                 <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-white/80 text-sm font-semibold uppercase tracking-wider">In Loving Memory</span>
                 </div>
              </div>
            </div>

            {/* Content */}
            <div className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">{data.name}</h2>
                <p className="text-o2-primary font-medium text-lg">{data.title}</p>
              </div>

              <div className="relative mb-8 pl-6 border-l-4 border-o2-accent/30">
                <Quote className="absolute -top-4 -left-4 text-o2-accent/20 w-12 h-12 fill-current transform -scale-x-100" />
                <p className="text-xl md:text-2xl font-serif italic text-gray-700 relative z-10 leading-relaxed">
                  "{data.quote}"
                </p>
              </div>

              <p className="text-gray-600 leading-relaxed mb-8">
                {data.memorialMessage}
              </p>

              <div className="flex items-center space-x-4">
                 <div className="h-px bg-gray-200 flex-grow"></div>
                 <span className="text-sm text-gray-400 font-serif italic">Always in our hearts</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
