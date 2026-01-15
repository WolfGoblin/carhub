import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
    title: 'Carhub | Innovate. Drive. Repeat.',
    description: 'Premium automotive restoration and service. Experience precision engineering and transparency.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark scroll-smooth">
            <body className={`${inter.variable} font-sans bg-background text-white/60 min-h-screen antialiased selection:bg-white/20`}>
                <Navbar />
                <main className="flex min-h-screen flex-col items-center justify-between">
                    {children}
                </main>
            </body>
        </html>
    );
}
