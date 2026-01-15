'use client';

import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function CarScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loading, setLoading] = useState(true);

    // Scroll progress for the entire container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Map scroll progress to frame index (0 to 39 for 40 frames)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 39]);

    // Opacity transforms for text overlays
    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2, 0.25], [0, 0, -50]);

    const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.5], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.5], [50, 0, 0, -50]);

    const opacity3 = useTransform(scrollYProgress, [0.55, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.6, 0.75, 0.8], [50, 0, 0, -50]);

    const opacity4 = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
    const y4 = useTransform(scrollYProgress, [0.85, 0.9, 1], [50, 0, 0]);


    // Load images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const frameCount = 40;

            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                // Construct filename: ezgif-frame-001.jpg, ezgif-frame-002.jpg, etc.
                const filename = `ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
                img.src = `/sequence/${filename}`;
                await img.decode().catch(() => {
                    console.warn(`Failed to load frame ${filename}`);
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
            setLoading(false);
        };

        loadImages();
    }, []);

    // Render to canvas
    useMotionValueEvent(frameIndex, "change", (latest) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');

        if (!canvas || !ctx) return;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const index = Math.round(latest);
        const activeIndex = Math.min(Math.max(index, 0), images.length - 1);

        if (images[activeIndex]) {
            const img = images[activeIndex];
            // Contain image within canvas
            const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        } else if (loading) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
            ctx.font = "20px Inter, sans-serif";
            ctx.fillText("Loading Experience...", 50, 50);
        }
    });

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-black">
            {/* Sticky Container */}
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">

                {/* Canvas Layer */}
                <canvas
                    ref={canvasRef}
                    width={1920}
                    height={1080}
                    className="w-full h-full object-contain opacity-60"
                />

                {/* Overlay Text Layer 1: 0% */}
                <motion.div
                    style={{ opacity: opacity1, y: y1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                >
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white/90 text-center uppercase">
                        Innovate. Drive. Repeat.
                    </h1>
                    <p className="mt-4 text-xl text-white/60">Welcome to Carhub</p>
                </motion.div>

                {/* Overlay Text Layer 2: 30% */}
                <motion.div
                    style={{ opacity: opacity2, y: y2 }}
                    className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                >
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white/90 text-center">
                        Precision Automotive Care
                    </h2>
                </motion.div>

                {/* Overlay Text Layer 3: 60% */}
                <motion.div
                    style={{ opacity: opacity3, y: y3 }}
                    className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                >
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white/90 text-center">
                        Every Part. Perfected.
                    </h2>
                </motion.div>

                {/* Overlay Text Layer 4: 90% */}
                <motion.div
                    style={{ opacity: opacity4, y: y4 }}
                    className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto"
                >
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white/90 text-center mb-8">
                        Restore Your Drive
                    </h2>
                    <Link
                        href="/contact"
                        className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors text-lg"
                    >
                        Get in Touch
                    </Link>
                </motion.div>

            </div>

            {/* Scroll Down Indicator (Optional) */}
            <motion.div
                style={{ opacity: opacity1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 animate-bounce"
            >
                Scroll to Explore
            </motion.div>
        </div>
    );
}
