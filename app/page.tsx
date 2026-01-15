import CarScroll from '@/components/CarScroll';

export default function Home() {
    return (
        <div className="w-full bg-black min-h-screen">
            <CarScroll />
            {/* Additional content could go below if needed, but the prompt implies the landing page IS the scrollytelling experience */}
            <div className="h-screen bg-neutral-900 flex items-center justify-center">
                <div className="text-center max-w-2xl px-6">
                    <h2 className="text-4xl font-bold mb-6 text-white/90">Experience the Difference</h2>
                    <p className="text-lg text-white/60 mb-8">
                        At Carhub, we strip away the unnecessary to focus on what matters: the pure performance and aesthetics of your vehicle.
                    </p>
                </div>
            </div>
        </div>
    );
}
