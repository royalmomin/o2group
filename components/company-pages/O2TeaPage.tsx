
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ProductShowcase } from '../ProductShowcase';
import { Company } from '../../types';
import { Leaf, ArrowDown, MapPin, Phone, Mail, ExternalLink, Star } from 'lucide-react';

interface O2TeaPageProps {
    company: Company;
}

const Marquee = ({ text }: { text: string }) => {
    return (
        <div className="bg-transparent border-t border-b border-[#d4af37]/20 py-6 overflow-hidden whitespace-nowrap backdrop-blur-sm">
            <motion.div
                className="inline-block text-sm font-medium uppercase tracking-[0.5em] text-[#d4af37]"
                animate={{ x: [0, -1000] }}
                transition={{ ease: "linear", duration: 35, repeat: Infinity }}
            >
                {text} • {text} • {text} • {text}
            </motion.div>
        </div>
    );
};

export const O2TeaPage: React.FC<O2TeaPageProps> = ({ company }) => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="bg-[#2b0a0a] min-h-screen font-sans selection:bg-[#d4af37] selection:text-[#2b0a0a] text-white overflow-x-hidden">

            {/* Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-[#d4af37] origin-left z-50"
                style={{ scaleX }}
            />

            {/* 1. HERO SECTION - Royal Heritage */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <motion.div
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 10, ease: "easeOut" }}
                        className="w-full h-full"
                    >
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=2821&auto=format&fit=crop')] bg-cover bg-center opacity-40" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2b0a0a] via-[#2b0a0a]/50 to-transparent" />
                    </motion.div>
                </div>

                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="flex flex-col items-center"
                    >
                        <span className="text-[#d4af37] font-bold tracking-[0.4em] uppercase text-xs md:text-sm mb-6 border border-[#d4af37] px-6 py-2 rounded-full inline-block">
                            Est. 2024 | Royal Collection
                        </span>
                        <h1 className="text-6xl md:text-9xl font-serif font-medium text-white mb-6 tracking-tight">
                            O2 <span className="text-[#d4af37] italic">Tea</span>
                        </h1>
                        <p className="text-[#e5e5e5] text-lg md:text-2xl leading-relaxed mb-10 font-light max-w-2xl mx-auto font-serif italic">
                            "A sip of royalty, harvested from the mist."
                        </p>

                        <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} className="group bg-[#d4af37] text-[#2b0a0a] px-10 py-4 rounded-full font-bold hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center gap-3">
                            Discover The Taste
                            <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* 2. GOLDEN MARQUEE */}
            <Marquee text="Premium Quality • Single Origin • Royal Heritage • The Taste of Excellence • Handpicked Leaves" />

            {/* 3. HERITAGE STORY - Cream Section */}
            <section className="py-24 px-6 bg-[#fffbfb] text-[#2b0a0a]">
                <div className="container mx-auto">
                    <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
                        <div className="w-full md:w-1/2 order-2 md:order-1">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">
                                    Crafted for the <br />
                                    <span className="text-[#d4af37] italic">Connoisseur.</span>
                                </h2>
                                <p className="text-gray-600 text-lg leading-relaxed font-light mb-8">
                                    Our journey begins in the high-altitude gardens where the air is pure and the soil is rich. Every leaf is handpicked with precision, ensuring that only the finest buds make it to your cup.
                                </p>
                                <div className="grid grid-cols-2 gap-8 border-t border-[#d4af37]/30 pt-8">
                                    <div>
                                        <div className="text-4xl font-serif text-[#d4af37] mb-2">24+</div>
                                        <div className="text-xs uppercase tracking-widest font-bold">Estates</div>
                                    </div>
                                    <div>
                                        <div className="text-4xl font-serif text-[#d4af37] mb-2">100%</div>
                                        <div className="text-xs uppercase tracking-widest font-bold">Organic</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        <div className="w-full md:w-1/2 order-1 md:order-2">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative group"
                            >
                                <div className="absolute inset-0 bg-[#d4af37] rounded-tl-[100px] rounded-br-[100px] transform rotate-3 group-hover:rotate-6 transition-transform duration-500 opacity-20"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=2787&auto=format&fit=crop"
                                    alt="Royal Tea Service"
                                    className="relative z-10 w-full h-[500px] object-cover rounded-tl-[100px] rounded-br-[100px] shadow-2xl"
                                />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. PRODUCTS SECTION */}
            <section id="products" className="py-24 bg-[#fffbfb] relative">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#fffbfb] to-transparent z-10"></div>

                <div className="container mx-auto px-6 relative z-20">
                    <div className="text-center mb-16">
                        <span className="text-[#d4af37] font-bold uppercase tracking-widest text-xs mb-4 block">Our Collection</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-[#2b0a0a]">The Royal Selection</h2>
                        <div className="w-24 h-1 bg-[#d4af37] mx-auto mt-6"></div>
                    </div>

                    {/* Pass 'gold' theme to product showcase */}
                    <div className="bg-white p-4 md:p-8 rounded-3xl shadow-xl border border-[#d4af37]/10">
                        <ProductShowcase companyId={company.id} companyName={company.name} theme="gold" />
                    </div>
                </div>
            </section>

            {/* 5. CONTACT SECTION - Preserved Gold & Maroon Theme */}
            <section className="bg-[#2b0a0a] text-white py-16 md:py-24 relative overflow-hidden">
                {/* Geometric Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.05]" style={{
                    backgroundImage: `radial-gradient(#d4af37 1px, transparent 1px)`,
                    backgroundSize: '30px 30px'
                }}></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Text Content */}
                        <div className="order-2 lg:order-1 pl-0 lg:pl-10 text-center lg:text-left">
                            <h2 className="text-4xl md:text-5xl font-serif mb-8 md:mb-12 font-bold text-[#d4af37]">Visit The Estate</h2>

                            <div className="space-y-6 md:space-y-8 flex flex-col items-center lg:items-start">
                                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-6 group">
                                    <div className="p-3 border border-[#d4af37]/30 rounded-lg group-hover:bg-[#d4af37] transition-colors duration-300">
                                        <MapPin className="text-[#d4af37] group-hover:text-[#2b0a0a]" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-lg text-gray-200 font-light leading-relaxed max-w-sm">
                                            {company.contact?.address || 'Tea Estate Rd, Darjeeling, West Bengal, 734101'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-6 group">
                                    <div className="p-3 border border-[#d4af37]/30 rounded-lg group-hover:bg-[#d4af37] transition-colors duration-300">
                                        <Phone className="text-[#d4af37] group-hover:text-[#2b0a0a]" size={24} />
                                    </div>
                                    <p className="text-lg text-gray-200 font-medium tracking-wide">
                                        {company.contact?.phone || '+91 354 225566'}
                                    </p>
                                </div>

                                <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-6 group">
                                    <div className="p-3 border border-[#d4af37]/30 rounded-lg group-hover:bg-[#d4af37] transition-colors duration-300">
                                        <Mail className="text-[#d4af37] group-hover:text-[#2b0a0a]" size={24} />
                                    </div>
                                    <a href={`mailto:${company.contact?.email}`} className="text-lg text-gray-200 hover:text-[#d4af37] transition font-medium">
                                        {company.contact?.email || 'sales@o2tea.example.com'}
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Image Section - O2 Tea Gold Product Image */}
                        <div className="order-1 lg:order-2 relative">
                            <div className="relative h-[350px] md:h-[500px] w-full flex items-center justify-center p-4 md:p-8">
                                <div className="absolute inset-0 bg-[#d4af37]/10 backdrop-blur-sm rounded-tl-[80px] rounded-br-[80px] -rotate-3 z-0 border border-[#d4af37]/20"></div>
                                <motion.img
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 1 }}
                                    src="/o2-tea-gold.jpg"
                                    alt="O2 Tea Gold"
                                    className="relative z-10 w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};
