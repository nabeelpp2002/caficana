'use client';

import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { coffeeProducts } from '@/data/products';

export default function ProductShowcase() {
    return (
        <section className="py-24 px-4 md:px-8 relative">
            {/* Coffee Splash Banner */}
            <motion.div
                initial={{ opacity: 0, y: -100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative h-64 mb-16 rounded-3xl overflow-hidden"
            >
                <img
                    src="/coffee/coffee-bean.jpg"
                    alt="Coffee Splash"
                    className="absolute inset-0 w-full h-full object-cover "
                />
            </motion.div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-6xl md:text-7xl font-['Playfair_Display'] font-bold text-center text-[#F5E6D3] mb-16"
                >
                    Our Signature Blends
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {coffeeProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
