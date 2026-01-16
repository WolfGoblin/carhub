'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full bg-black border-t border-white/10 pt-16 pb-8 px-6 md:px-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">

                {/* Left: Logo and Tagline */}
                <div className="flex flex-col gap-6">
                    <Link href="/" className="relative w-48 h-20 md:w-64 md:h-24">
                        <Image
                            src="/logo.png"
                            alt="Carhub"
                            fill
                            className="object-contain object-left"
                        />
                    </Link>
                    <p className="text-white/40 max-w-xs">
                        The Home of Automotive Innovation.
                        <br />
                        Innovate. Drive. Repeat.
                    </p>
                </div>

                {/* Right: Contact Details */}
                <div className="flex flex-col gap-6">
                    <h3 className="text-xl font-semibold text-white/90">Contact Us</h3>

                    <div className="space-y-4">
                        <div className="flex items-start gap-3 text-white/60">
                            <MapPin className="w-5 h-5 mt-1 shrink-0" />
                            <p>77 Seke Road,<br />Harare</p>
                        </div>

                        <div className="flex items-center gap-3 text-white/60">
                            <Phone className="w-5 h-5 shrink-0" />
                            <a href="tel:+263779839478" className="hover:text-white transition-colors">
                                +263 779 839 478
                            </a>
                        </div>

                        <div className="flex items-center gap-3 text-white/60">
                            <Mail className="w-5 h-5 shrink-0" />
                            <a href="mailto:info@carhubzimbabwe.com" className="hover:text-white transition-colors">
                                info@carhubzimbabwe.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/5 text-center text-sm text-white/20">
                <p>&copy; {new Date().getFullYear()} Carhub Zimbabwe. All rights reserved.</p>
            </div>
        </footer>
    );
}
