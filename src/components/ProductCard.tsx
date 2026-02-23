'use client';

import { motion } from 'framer-motion';
import { CoffeeProduct } from '@/data/products';
import GlassyButton from './GlassyButton';

interface ProductCardProps {
    product: CoffeeProduct;
    index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative bg-[#F9F7F3] rounded-[2rem] pt-[300px] pb-6 px-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_50px_-15px_rgba(0,0,0,0.2)] flex flex-col w-full mx-auto border border-black/5 overflow-hidden min-h-[480px]"
        >
            {/* Background Image Container */}
            <div className="absolute top-4 left-4 right-4 h-[270px] rounded-[1.5rem] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:top-0 group-hover:left-0 group-hover:right-0 group-hover:bottom-0 group-hover:h-full group-hover:rounded-none z-0 bg-[#E8E3DD]">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Glassmorphism Overlays for Text Legibility (Hover Only) */}
                <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-[#F9F7F3]/95 via-[#F9F7F3]/80 to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-500 backdrop-blur-md" />
            </div>

            {/* Content Area */}
            <div className="relative z-10 w-full flex flex-col flex-1 pointer-events-none">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[1.35rem] font-semibold text-[#1A1A1A] font-['Inter'] flex items-center gap-2 group-hover:text-[#000] transition-colors duration-500">
                        {product.name}
                        <svg className="w-[22px] h-[22px] text-[#219653]" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                    </h3>
                </div>

                <p className="text-[1.05rem] text-[#666666] mb-8 font-['Inter'] leading-relaxed group-hover:text-[#333] transition-colors duration-500 line-clamp-2">
                    {product.description}
                </p>

                {/* Bottom Stats / Action Bar */}
                <div className="flex items-center justify-between w-full mt-auto pointer-events-auto">
                    <div className="flex items-center gap-4 text-[#777] group-hover:text-[#444] text-sm font-semibold transition-colors duration-500">
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            312
                        </span>
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            48
                        </span>
                    </div>

                    <GlassyButton className="flex items-center gap-1.5 px-6 py-2 text-[15px]">
                        {product.price}
                        <span className="text-xl leading-none font-normal">+</span>
                    </GlassyButton>
                </div>
            </div>
        </motion.div>
    );
}
