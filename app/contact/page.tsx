'use client';

import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-background flex flex-col lg:flex-row items-start justify-center gap-16 lg:gap-32 max-w-7xl mx-auto">

            {/* Contact Info */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex-1"
            >
                <h1 className="text-5xl md:text-6xl font-bold mb-8 text-white/90">Get in Touch</h1>
                <p className="text-xl text-white/60 mb-12 max-w-lg">
                    Ready to restore your drive? Contact us today for a consultation or quote.
                </p>

                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <MapPin className="w-6 h-6 text-white/80 mt-1" />
                        <div>
                            <h3 className="text-lg font-semibold text-white/90">Workshop</h3>
                            <p className="text-white/50">77 Seke Road,<br />Harare</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Phone className="w-6 h-6 text-white/80 mt-1" />
                        <div>
                            <h3 className="text-lg font-semibold text-white/90">Phone</h3>
                            <p className="text-white/50">+263 779 839 478</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Mail className="w-6 h-6 text-white/80 mt-1" />
                        <div>
                            <h3 className="text-lg font-semibold text-white/90">Email</h3>
                            <p className="text-white/50">info@carhubzimbabwe.com</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex-1 w-full max-w-md bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10"
            >
                <form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-2">Name</label>
                        <input
                            type="text"
                            id="name"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all placeholder:text-white/20"
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all placeholder:text-white/20"
                            placeholder="john@example.com"
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-2">Message</label>
                        <textarea
                            id="message"
                            rows={4}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all placeholder:text-white/20 resize-none"
                            placeholder="Tell us about your vehicle..."
                        />
                    </div>

                    <button
                        type="button"
                        className="w-full bg-white text-black font-semibold py-4 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group"
                    >
                        Send Message
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
