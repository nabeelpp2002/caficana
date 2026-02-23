'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';

const HeroCanvasAnimation = dynamic(() => import('@/components/HeroCanvasAnimation'), { ssr: false });
import ProductShowcase from '@/components/ProductShowcase';
import FeatureSection from '@/components/FeatureSection';
import FinalCTA from '@/components/FinalCTA';
import FlowingMenu from '@/components/FlowingMenu';
import ProfileCard from '@/components/ProfileCard';
import StaggeredMenu from '@/components/StaggeredMenu';
import CurvedLoop from '@/components/CurvedLoop';

const coffeeMenuItems = [
    { link: '#cappuccino', text: 'Classic Cappuccino', image: '/coffee/cappuccino.jpg' },
    { link: '#latte', text: 'Velvet Latte', image: '/coffee/latte.jpg' },
    { link: '#mocha', text: 'Signature Mocha', image: '/coffee/mocha.jpg' },
    { link: '#beans', text: 'Artisanal Beans', image: '/coffee/coffee-bean.jpg' }
];

const staggeredMenuItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '#' },
    { label: 'Menu', ariaLabel: 'View our coffees', link: '#menu' },
    { label: 'Roaster', ariaLabel: 'Meet the master roaster', link: '#roaster' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '#contact' }
];

const socialItems = [
    { label: 'Instagram', link: 'https://instagram.com' },
    { label: 'X (Twitter)', link: 'https://twitter.com' },
    { label: 'LinkedIn', link: 'https://linkedin.com' }
];

export default function Home() {
    useEffect(() => {
        // Ensure smooth scroll behavior
        document.documentElement.style.scrollBehavior = 'smooth';
    }, []);

    return (
        <main className="bg-[#1A0F0A] min-h-screen">
            {/* Hero: Scroll-Triggered Canvas Animation */}
            <HeroCanvasAnimation />

            {/* Product Showcase Section */}
            <ProductShowcase />

            {/* Feature Highlights Section */}
            <FeatureSection />

            {/* Futuristic 3D Master Roaster Profile Section */}
            <div className="w-full relative py-24 bg-gradient-to-b from-[#1A0F0A] to-[#2D1810]">
                <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="flex-1 text-center md:text-left z-20">
                        <h2 className="text-4xl md:text-6xl font-['Playfair_Display'] font-bold text-[#F5E6D3] mb-6">
                            Meet the Master
                        </h2>
                        <p className="text-lg md:text-xl text-[#C9B8A0] font-['Inter'] leading-relaxed max-w-xl mx-auto md:mx-0">
                            Our lead roaster, Alessandro Ricci, brings over two decades of artisanal experience to every batch.
                            Hover over his profile to discover the passion and precision that goes into roasting our signature blends.
                        </p>
                    </div>

                    <div className="flex-1 w-full flex justify-center perspective-[1000px]">
                        <ProfileCard
                            name="Alessandro Ricci"
                            title="Coffee Master & Lead Roaster"
                            handle="master_alessandro"
                            status="Currently Roasting"
                            contactText="Book a Tasting"
                            avatarUrl="/coffee/121.jpg"
                            miniAvatarUrl="/coffee/121.jpg"
                            showUserInfo={true}
                            enableTilt={true}
                            enableMobileTilt={true}
                            behindGlowColor="rgba(212, 165, 116, 0.4)"
                            innerGradient="linear-gradient(145deg, #3D2820 0%, #1A0F0A 100%)"
                        />
                    </div>
                </div>
            </div>
            {/* GSAP Flowing Menu Section */}
            <div className="w-full h-[600px] md:h-[800px] relative py-12">
                <FlowingMenu
                    items={coffeeMenuItems}
                    speed={15}
                    textColor="#F5E6D3"
                    bgColor="#1A0F0A"
                    marqueeBgColor="#F5E6D3"
                    marqueeTextColor="#1A0F0A"
                    borderColor="#5A4034"
                />
            </div>

            {/* Curved Loop Divider */}
            <div className="w-full bg-[#1A0F0A] overflow-hidden -mt-12 py-12 relative z-10">
                <CurvedLoop
                    marqueeText="Artisanal Beans ✦ Master Roaster ✦ Fresh Brews ✦ Sip & Enjoy ✦"
                    speed={1.5}
                    curveAmount={350}
                    direction="left"
                    className="fill-[#D4A574] opacity-90 drop-shadow-[0_5px_15px_rgba(212,165,116,0.2)]"
                />
            </div>

            {/* Final Call-to-Action */}
            <FinalCTA />

            {/* GSAP Staggered Menu */}
            <StaggeredMenu
                position="right"
                items={staggeredMenuItems}
                socialItems={socialItems}
                displaySocials={true}
                displayItemNumbering={true}
                menuButtonColor="#C9B8A0"
                openMenuButtonColor="#F5E6D3"
                changeMenuColorOnOpen={true}
                colors={['#1A0F0A', '#2D1810']}
                accentColor="#D4A574"
            />
        </main>
    );
}
