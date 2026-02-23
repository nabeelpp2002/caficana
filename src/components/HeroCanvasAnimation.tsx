'use client';
import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion';
import GlassyButton from './GlassyButton';

const TOTAL_FRAMES = 240; // Adjust based on your frame count
const FRAME_PATH = '/frames'; // Folder containing ezgif-frame-001.jpg to ezgif-frame-240.jpg

export default function HeroCanvasAnimation() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);

    // Scroll progress tracking
    // Track scroll specifically relative to our tall container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    // Smooth spring animation for buttery scroll
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Anti-gravity effect removed to keep screen perfectly fixed

    // Map scroll to frame index (bi-directional)
    const frameIndex = useTransform(
        smoothProgress,
        [0, 1],
        [0, TOTAL_FRAMES - 1]
    );

    // Preload all frames
    useEffect(() => {
        const loadImages = async () => {
            const imagePromises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
                return new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    img.src = `${FRAME_PATH}/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;
                    img.onload = () => {
                        setLoadProgress((prev) => prev + (100 / TOTAL_FRAMES));
                        resolve(img);
                    };
                    img.onerror = reject;
                });
            });

            const loadedImages = await Promise.all(imagePromises);
            setImages(loadedImages);
            setImagesLoaded(true);
        };

        loadImages();
    }, []);

    // Canvas rendering
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const renderFrame = () => {
            const currentFrame = Math.round(frameIndex.get());
            const img = images[Math.max(0, Math.min(currentFrame, TOTAL_FRAMES - 1))];

            if (img) {
                // Responsive canvas sizing
                const parent = canvas.parentElement;
                if (!parent) return;

                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;

                const scale = Math.max(
                    canvas.width / img.width,
                    canvas.height / img.height
                );

                const scaledWidth = img.width * scale;
                const scaledHeight = img.height * scale;
                const x = (canvas.width - scaledWidth) / 2;
                const y = (canvas.height - scaledHeight) / 2;

                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
            }
        };

        const unsubscribe = frameIndex.on('change', renderFrame);
        renderFrame(); // Initial render

        // Handle window resize
        const handleResize = () => renderFrame();
        window.addEventListener('resize', handleResize);

        return () => {
            unsubscribe();
            window.removeEventListener('resize', handleResize);
        };
    }, [imagesLoaded, images, frameIndex]);

    // Text overlay animations
    const section1Opacity = useTransform(smoothProgress, [0, 0.1, 0.2, 0.25], [1, 1, 1, 0]);
    const section2Opacity = useTransform(smoothProgress, [0.3, 0.35, 0.5, 0.55], [0, 1, 1, 0]);
    const section3Opacity = useTransform(smoothProgress, [0.6, 0.65, 0.8, 0.85], [0, 1, 1, 0]);
    const section4Opacity = useTransform(smoothProgress, [0.9, 0.92, 0.98, 1], [0, 1, 1, 0]);
    const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

    return (
        <div ref={containerRef} className="relative h-[800vh]">
            {!imagesLoaded ? (
                <div className="sticky top-0 h-screen w-full bg-[#1A0F0A] flex flex-col items-center justify-center z-50">
                    <div className="w-64 h-2 bg-amber-900/30 rounded-full overflow-hidden mb-4">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#D4A574] to-[#BA8A5A]"
                            initial={{ width: '0%' }}
                            animate={{ width: `${loadProgress}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                    <p className="text-amber-100/70 text-lg font-['Inter']">
                        Loading Experience... {Math.round(loadProgress)}%
                    </p>
                </div>
            ) : (
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <div className="w-full h-full">
                        <canvas
                            ref={canvasRef}
                            className="w-full h-full"
                        />
                    </div>

                    {/* Text Overlays */}
                    <div className="absolute inset-0 pointer-events-none flex flex-col justify-center">
                        <motion.div
                            style={{ opacity: section1Opacity }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                        >
                            <h1 className="text-7xl md:text-9xl font-['Playfair_Display'] font-bold text-amber-50 mb-4 tracking-tight">
                                Experience Coffee
                            </h1>
                            <p className="text-xl md:text-2xl text-amber-100/80 font-['Inter']">
                                Where every sip defies gravity
                            </p>
                        </motion.div>

                        <motion.div
                            style={{ opacity: section2Opacity }}
                            className="absolute inset-0 flex flex-col items-start justify-center text-left px-8 md:px-16"
                        >
                            <h2 className="text-5xl md:text-7xl font-['Playfair_Display'] font-semibold text-amber-50 mb-3 max-w-2xl">
                                Crafted to Perfection
                            </h2>
                            <p className="text-lg md:text-xl text-amber-100/70 font-['Inter'] max-w-2xl">
                                From bean to cup, excellence floats in every drop
                            </p>
                        </motion.div>

                        <motion.div
                            style={{ opacity: section3Opacity }}
                            className="absolute inset-0 flex flex-col items-end justify-center text-right px-8 md:px-16"
                        >
                            <h2 className="text-5xl md:text-7xl font-['Playfair_Display'] font-semibold text-amber-50 mb-3 max-w-2xl">
                                Anti-Gravity Flavor
                            </h2>
                            <p className="text-lg md:text-xl text-amber-100/70 font-['Inter'] max-w-2xl">
                                Defying expectations, elevating taste beyond limits
                            </p>
                        </motion.div>

                        <motion.div
                            style={{ opacity: section4Opacity }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                        >
                            <h2 className="text-6xl md:text-8xl font-['Playfair_Display'] font-bold text-amber-50 mb-6">
                                Discover Your Blend
                            </h2>
                            <GlassyButton className="w-64 h-16 text-xl">
                                Explore Collection ↓
                            </GlassyButton>
                        </motion.div>
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        style={{ opacity: scrollIndicatorOpacity }}
                        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    >
                        <p className="text-amber-100/60 text-sm font-['Inter'] tracking-wider uppercase">
                            Scroll to Explore
                        </p>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="w-6 h-10 border-2 border-amber-100/40 rounded-full flex items-start justify-center p-2"
                        >
                            <div className="w-1 h-3 bg-amber-100/60 rounded-full" />
                        </motion.div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
