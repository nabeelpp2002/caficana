'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassyButtonProps extends Omit<HTMLMotionProps<"button">, 'children'> {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

export default function GlassyButton({ children, className = '', onClick, ...props }: GlassyButtonProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`relative group overflow-hidden rounded-full font-semibold transition-all duration-300 ${className}`}
            {...props}
        >
            {/* Colorful Mesh Gradient Background Block - Coffee Theme Liquify */}
            <div className="absolute inset-0 z-0 opacity-90 group-hover:opacity-100 transition-opacity duration-500">
                {/* Base mix - warm roasted tones */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#8C6239] via-[#BA8A5A] to-[#D4A574] opacity-80" />

                {/* Animated glowing liquid orbs - flowing horizontally */}
                <motion.div
                    animate={{
                        x: ['-50%', '150%', '-50%'],
                        scale: [1, 1.5, 1]
                    }}
                    transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                    className="absolute top-0 -left-[50%] w-full h-full bg-[#E5C19A] rounded-full mix-blend-overlay filter blur-xl opacity-90"
                />

                <motion.div
                    animate={{
                        x: ['100%', '-100%', '100%'],
                        scale: [1.2, 0.8, 1.2]
                    }}
                    transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
                    className="absolute top-0 right-[-50%] w-full h-full bg-[#4F2C1D] rounded-full mix-blend-multiply filter blur-2xl opacity-60"
                />
            </div>

            {/* Frosted Glass Overlay */}
            <div className="absolute inset-[1px] z-10 bg-[#F9F7F3]/30 backdrop-blur-md rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)] border border-[#F5E6D3]/50" />

            {/* Content Layer */}
            <div className="relative z-20 flex items-center justify-center w-full h-full">
                <span className="text-[#1A0F0A] drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]">
                    {children}
                </span>
            </div>
        </motion.button>
    );
}
