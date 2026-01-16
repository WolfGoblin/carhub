'use client';

import { motion } from 'framer-motion';
import { Wrench, Car, Paintbrush, Armchair, Sparkles, Hammer, Activity, ShieldCheck, Cog } from 'lucide-react';

export const services = [
    { name: 'Automotive Repairs', description: 'Complete mechanical diagnostics and repair.', icon: Wrench },
    { name: 'Panel Beating', description: 'Precision bodywork restoration.', icon: Hammer },
    { name: 'Spray Painting', description: 'Factory-grade color matching and finish.', icon: Paintbrush },
    { name: 'Car Servicing', description: 'Routine maintenance for peak performance.', icon: Activity },
    { name: 'Suspension', description: 'Ride handling and shock absorption tuning.', icon: Cog },
    { name: 'Facelifts', description: 'Modernizing modifications and body kits.', icon: Car },
    { name: 'Buffing & Polishing', description: 'Restoring showroom shine.', icon: Sparkles },
    { name: 'Headlamp Restoration', description: 'Clarity and visibility enhancement.', icon: Sparkles },
    { name: 'Upholstery', description: 'Interior leather and fabric renewal.', icon: Armchair },
    { name: 'Windscreen Replacement', description: 'Safety-certified glass installation.', icon: ShieldCheck },
];

export default function ServicesList() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
                <motion.div
                    key={service.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                    <service.icon className="w-10 h-10 text-white/80 mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-2xl font-semibold mb-3 text-white/90">{service.name}</h3>
                    <p className="text-white/50 leading-relaxed">{service.description}</p>
                </motion.div>
            ))}
        </div>
    );
}
