'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';

const navLinks = [
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 pointer-events-none">
            <div className="pointer-events-auto">
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative w-96 h-36">
                        <Image
                            src="/logo.png"
                            alt="Carhub"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </Link>
            </div>

            <div className="flex gap-8 pointer-events-auto bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                {navLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`text-sm font-medium transition-colors hover:text-white ${pathname === link.href ? 'text-white' : 'text-white/60'
                            }`}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </nav>
    );
}
