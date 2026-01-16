'use client';

import { motion } from 'framer-motion';
import ServicesList from '@/components/ServicesList';

export default function ServicesPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-background">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-20"
            >
                <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white/90">Our Expertise</h1>
                <p className="text-xl text-white/60 max-w-2xl mx-auto">
                    Comprehensive automotive care delivered with precision and passion.
                </p>
            </motion.div>

            <ServicesList />
        </div>
    );
}
