
import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import { api } from '../services/api';
import { ShoppingCart, Star, CheckCircle, ShieldCheck, Leaf, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductShowcaseProps {
    companyId: string;
    companyName: string;
}

const WhyBuyStrip = ({ theme = 'green' }: { theme?: 'green' | 'gold' }) => {
    const styles = theme === 'gold'
        ? { container: 'bg-[#d4af37]/10 border-[#d4af37]/20', text: 'text-[#2b0a0a]', icon: 'text-[#d4af37]' }
        : { container: 'bg-green-50 border-green-100', text: 'text-green-800', icon: 'text-green-600' };

    return (
        <div className={`flex flex-wrap items-center justify-between gap-4 py-4 px-6 rounded-xl border mb-10 ${styles.container}`}>
            {[
                { icon: Leaf, text: "100% Quality Tea Leaves" },
                { icon: ShieldCheck, text: "Trusted Indian Brand" },
                { icon: CheckCircle, text: "Hygienic Packaging" },
                { icon: Truck, text: "Available on Flipkart & Amazon" }
            ].map((item, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`flex items-center gap-2 text-sm font-semibold ${styles.text}`}
                >
                    <item.icon size={18} className={styles.icon} />
                    <span>{item.text}</span>
                </motion.div>
            ))}
        </div>
    );
};

const TrustSection = () => (
    <div className="mt-12 text-center border-t border-gray-100 pt-8">
        <p className="text-gray-500 mb-4 font-medium uppercase tracking-wider text-xs">Available on India's Trusted Marketplaces</p>
        <div className="flex justify-center items-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple Text Logos as placeholders if images not available */}
            <div className="text-2xl font-bold font-sans text-[#2874f0] tracking-tight hover:scale-110 transition">Flipkart</div>
            <div className="text-2xl font-bold font-sans text-[#FF9900] tracking-tight hover:scale-110 transition flex items-center">
                amazon<span className="text-black text-lg ml-0.5">.in</span>
            </div>
        </div>
    </div>
);

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({ companyId, companyName, theme = 'green' }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await api.getProducts(companyId);
                // Sort: Featured first, then by sortOrder
                const sorted = data
                    .filter(p => p.isActive)
                    .sort((a, b) => (Number(b.isFeatured) - Number(a.isFeatured)) || (a.sortOrder - b.sortOrder));
                setProducts(sorted);
            } catch (error) {
                console.error("Failed to load products", error);
            } finally {
                setLoading(false);
            }
        };

        if (companyId) {
            fetchProducts();
        }
    }, [companyId]);

    if (loading) return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12 animate-pulse">
            {[1, 2, 3, 4].map(i => <div key={i} className="bg-gray-200 h-80 rounded-xl"></div>)}
        </div>
    );

    if (products.length === 0) return null;

    return (
        <div className="py-12 border-t border-gray-100">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Buy {companyName} Online
            </h3>

            <WhyBuyStrip theme={theme} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                <AnimatePresence>
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col"
                        >
                            {/* Image Area */}
                            <div className="relative h-64 p-6 flex items-center justify-center bg-white group">
                                {product.isFeatured && (
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                                            <Star size={12} fill="currentColor" /> BEST SELLER
                                        </span>
                                    </div>
                                )}

                                <img
                                    src={product.productImageUrl}
                                    alt={product.productName}
                                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                                />

                                {/* Badges */}
                                <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                                    {product.badges?.map(badge => (
                                        <span key={badge} className="px-2 py-1 bg-gray-100/80 backdrop-blur-sm text-gray-700 text-[10px] uppercase font-bold rounded border border-gray-200">
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 border-t border-gray-50 bg-gray-50/50 flex-1 flex flex-col">
                                <h4 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2" title={product.productName}>
                                    {product.productName}
                                </h4>

                                <div className="mt-auto pt-6 grid grid-cols-2 gap-3">
                                    {product.flipkartUrl ? (
                                        <a
                                            href={product.flipkartUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="col-span-1 flex items-center justify-center py-2.5 px-2 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700 transition shadow-sm hover:shadow"
                                        >
                                            <div className="flex items-center gap-2">
                                                <ShoppingCart size={14} /> Flipkart
                                            </div>
                                        </a>
                                    ) : (
                                        <div className="col-span-1"></div>
                                    )}

                                    {product.amazonUrl ? (
                                        <a
                                            href={product.amazonUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="col-span-1 flex items-center justify-center py-2.5 px-2 bg-orange-500 text-white text-xs font-bold rounded hover:bg-orange-600 transition shadow-sm hover:shadow"
                                        >
                                            <div className="flex items-center gap-2">
                                                <ShoppingCart size={14} /> Amazon
                                            </div>
                                        </a>
                                    ) : (
                                        <div className="col-span-1"></div>
                                    )}

                                    {!product.flipkartUrl && !product.amazonUrl && (
                                        <div className="col-span-2 py-2.5 bg-gray-200 text-gray-500 text-sm font-bold rounded text-center">
                                            Coming Soon Online
                                        </div>
                                    )}

                                    {(product.flipkartUrl && !product.amazonUrl) && (
                                        <div className="col-span-1 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-400 font-medium">
                                            Amazon N/A
                                        </div>
                                    )}
                                    {(!product.flipkartUrl && product.amazonUrl) && (
                                        <div className="col-span-1 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-400 font-medium">
                                            Flipkart N/A
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <TrustSection />
        </div>
    );
};
