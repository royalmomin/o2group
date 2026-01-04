import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Award, History } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="bg-white">
       {/* Header */}
       <div className="relative py-32 md:py-48 bg-o2-dark text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-20"></div>
          <div className="container mx-auto px-6 relative z-10 text-center">
             <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-serif font-bold mb-6"
             >
                Our Legacy & Future
             </motion.h1>
             <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-300 max-w-2xl mx-auto"
             >
                Building a better tomorrow through diversified excellence in manufacturing, agriculture, healthcare, and education.
             </motion.p>
          </div>
       </div>

       {/* Mission & Vision */}
       <section className="py-20 container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
             <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-gray-50 p-10 rounded-2xl border border-gray-100"
             >
                <div className="w-16 h-16 bg-o2-primary/10 rounded-full flex items-center justify-center text-o2-primary mb-6">
                   <Target size={32} />
                </div>
                <h2 className="text-3xl font-serif font-bold mb-4 text-gray-900">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                   To provide superior products and services that enhance the quality of life for our customers and communities, while maintaining the highest standards of integrity and sustainability in everything we do.
                </p>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-gray-50 p-10 rounded-2xl border border-gray-100"
             >
                <div className="w-16 h-16 bg-o2-accent/10 rounded-full flex items-center justify-center text-o2-accent mb-6">
                   <Eye size={32} />
                </div>
                <h2 className="text-3xl font-serif font-bold mb-4 text-gray-900">Our Vision</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                   To be a globally recognized conglomerate known for innovation, community empowerment, and ethical leadership across all our business sectors.
                </p>
             </motion.div>
          </div>
       </section>

       {/* History Timeline */}
       <section className="py-20 bg-gray-900 text-white">
          <div className="container mx-auto px-6">
             <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Our Journey</h2>
                <div className="h-1 w-20 bg-o2-accent mx-auto"></div>
             </div>

             <div className="max-w-4xl mx-auto space-y-12 relative">
                <div className="absolute left-4 md:left-1/2 h-full w-0.5 bg-gray-700 transform md:-translate-x-1/2"></div>
                
                {/* Timeline Item 1 */}
                <div className="relative flex flex-col md:flex-row items-center justify-between">
                   <div className="md:w-1/2 md:pr-12 md:text-right pl-12 md:pl-0 mb-4 md:mb-0">
                      <span className="text-o2-accent font-bold text-xl block mb-2">1985</span>
                      <h3 className="text-2xl font-bold mb-2">Inception</h3>
                      <p className="text-gray-400">Founded by Late Shri Anant Sharma with the establishment of Jeet Biri Manufacturing Co.</p>
                   </div>
                   <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-o2-accent rounded-full transform -translate-x-1/2 border-4 border-gray-900"></div>
                   <div className="md:w-1/2"></div>
                </div>

                {/* Timeline Item 2 */}
                <div className="relative flex flex-col md:flex-row items-center justify-between">
                   <div className="md:w-1/2"></div>
                   <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-o2-primary rounded-full transform -translate-x-1/2 border-4 border-gray-900"></div>
                   <div className="md:w-1/2 md:pl-12 pl-12">
                      <span className="text-o2-primary font-bold text-xl block mb-2">1998</span>
                      <h3 className="text-2xl font-bold mb-2">Expansion into Agriculture</h3>
                      <p className="text-gray-400">O2 Industries was formed to manage tea estates in Darjeeling, marking our entry into the beverage sector.</p>
                   </div>
                </div>

                {/* Timeline Item 3 */}
                <div className="relative flex flex-col md:flex-row items-center justify-between">
                   <div className="md:w-1/2 md:pr-12 md:text-right pl-12 md:pl-0 mb-4 md:mb-0">
                      <span className="text-o2-accent font-bold text-xl block mb-2">2005</span>
                      <h3 className="text-2xl font-bold mb-2">Healthcare Initiative</h3>
                      <p className="text-gray-400">The O2 Hospitals opened its doors, providing critical care infrastructure to North Bengal.</p>
                   </div>
                   <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-o2-accent rounded-full transform -translate-x-1/2 border-4 border-gray-900"></div>
                   <div className="md:w-1/2"></div>
                </div>

                {/* Timeline Item 4 */}
                <div className="relative flex flex-col md:flex-row items-center justify-between">
                   <div className="md:w-1/2"></div>
                   <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-o2-primary rounded-full transform -translate-x-1/2 border-4 border-gray-900"></div>
                   <div className="md:w-1/2 md:pl-12 pl-12">
                      <span className="text-o2-primary font-bold text-xl block mb-2">2012</span>
                      <h3 className="text-2xl font-bold mb-2">Educating the Future</h3>
                      <p className="text-gray-400">O2 Public School was established to bring world-class holistic education to the region.</p>
                   </div>
                </div>
             </div>
          </div>
       </section>

       {/* Values Grid */}
       <section className="py-20 bg-white container mx-auto px-6">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-gray-900">Core Values</h2>
             <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide every decision we make.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             {[
                { title: 'Integrity', desc: 'We uphold the highest standards of honesty and strong moral principles in all our actions.' },
                { title: 'Community', desc: 'We believe in growing together with the communities where we operate.' },
                { title: 'Innovation', desc: 'We constantly strive to improve our products and processes through creative solutions.' },
                { title: 'Sustainability', desc: 'We are committed to environmentally responsible practices for a greener future.' },
                { title: 'Quality', desc: 'We never compromise on the quality of our products and services.' },
                { title: 'Respect', desc: 'We value every individual and treat everyone with dignity and respect.' },
             ].map((val, idx) => (
                <div key={idx} className="p-8 border border-gray-100 rounded-xl hover:shadow-lg transition bg-gray-50/50">
                   <h3 className="text-xl font-bold text-o2-dark mb-3">{val.title}</h3>
                   <p className="text-gray-600 text-sm leading-relaxed">{val.desc}</p>
                </div>
             ))}
          </div>
       </section>
    </div>
  );
};