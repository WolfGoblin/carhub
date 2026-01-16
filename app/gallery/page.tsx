import fs from 'fs';
import path from 'path';
import Image from 'next/image';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'Gallery | Carhub',
    description: 'A showcase of our finest automotive restoration work.',
};

export default function GalleryPage() {
    const galleryDir = path.join(process.cwd(), 'public', 'Gallery');

    let images: string[] = [];

    try {
        const files = fs.readdirSync(galleryDir);
        images = files.filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file));
    } catch (error) {
        console.error('Error reading gallery directory:', error);
    }

    return (
        <main className="min-h-screen bg-black overflow-hidden flex flex-col">
            <div className="pt-32 pb-20 px-6 md:px-12 flex-grow">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white/90">Our Gallery</h1>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto">
                        Witness the precision and artistry of our past projects.
                    </p>
                </div>

                {images.length === 0 ? (
                    <div className="text-center text-white/40 py-20">
                        No images found in gallery.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                        {images.map((image, index) => (
                            <div
                                key={index}
                                className="relative aspect-video group overflow-hidden rounded-xl bg-neutral-900 border border-white/10"
                            >
                                <Image
                                    src={`/Gallery/${image}`}
                                    alt={`Carhub Project ${index + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
