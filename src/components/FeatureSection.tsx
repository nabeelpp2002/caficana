'use client';

import { motion } from 'framer-motion';
import { features } from '@/data/products';
import CardSwap, { Card } from './CardSwap';

export default function FeatureSection() {
    return (
        <section className="py-24 px-4 md:px-8 relative overflow-hidden min-h-[800px] flex items-center">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0F0A] via-[#2D1810] to-[#1A0F0A] opacity-50" />

            <div className="max-w-7xl mx-auto relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                {/* Left Side: Summary & Cup */}
                <div className="space-y-12 z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-['Playfair_Display'] font-bold text-[#F5E6D3] mb-6">
                            The Coffee Experience
                        </h2>
                        <p className="text-lg md:text-xl text-[#C9B8A0] font-['Inter'] leading-relaxed max-w-xl">
                            Discover what makes our roasts exceptional. We combine ethically sourced beans with artisanal roasting processes to create an atmosphere of inspiration in every cup.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative w-full max-w-lg aspect-square mx-auto lg:ml-0"
                    >
                        {/* Premium Glow Backdrop */}
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1],
                                opacity: [0.5, 0.8, 0.5]
                            }}
                            transition={{
                                rotate: { repeat: Infinity, duration: 25, ease: 'linear' },
                                scale: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
                                opacity: { repeat: Infinity, duration: 4, ease: 'easeInOut' }
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-[#D4A574]/40 via-[#BA8A5A]/20 to-[#8C6239]/40 rounded-full blur-[80px]"
                        />

                        {/* Additional precise spotlight backlight */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/5 rounded-full blur-[40px] z-0" />

                        {/* Static Large Image */}
                        <motion.img
                            src="/coffee/cof2.jpg"
                            alt="Premium Coffee Experience"
                            className="relative z-10 w-full h-full object-cover rounded-[2rem] drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-white/10"
                        />
                    </motion.div>
                </div>

                {/* Right Side: Interactive CardSwap */}
                <div className="relative h-[600px] w-full flex items-center justify-center lg:justify-end z-30 pointer-events-auto">
                    <CardSwap
                        width={400}
                        height={280}
                        cardDistance={50}
                        verticalDistance={60}
                        delay={4000}
                        pauseOnHover={true}
                    >
                        {features.map((feature, i) => (
                            <Card key={i} className="p-8 flex flex-col justify-center shadow-[0_20px_40px_rgba(0,0,0,0.5)] cursor-pointer hover:border-[#D4A574]/50 transition-colors">
                                <h3 className="text-2xl font-['Playfair_Display'] font-bold text-[#D4A574] mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-[15px] sm:text-base text-[#F5E6D3] font-['Inter'] leading-relaxed drop-shadow-md">
                                    {feature.description}
                                </p>
                            </Card>
                        ))}
                    </CardSwap>
                </div>
            </div>
        </section>
    );
}
