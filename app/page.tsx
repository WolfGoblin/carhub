import CarScroll from '@/components/CarScroll';
import ServicesList from '@/components/ServicesList';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <div className="w-full bg-black min-h-screen">
            <CarScroll />

            {/* Services Section */}
            <section className="py-32 px-6 md:px-12 bg-neutral-900/50">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-20 text-center">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white/90">Our Services</h2>
                        <p className="text-lg text-white/50 max-w-2xl mx-auto">
                            We offer a comprehensive range of premium automotive solutions designed to keep your vehicle in peak condition.
                        </p>
                    </div>
                    <ServicesList />
                </div>
            </section>

            {/* Experience Section (Existing but refined) */}
            <section className="py-32 bg-black flex items-center justify-center border-t border-white/5">
                <div className="text-center max-w-3xl px-6">
                    <h2 className="text-4xl font-bold mb-6 text-white/90">Experience the Difference</h2>
                    <p className="text-lg text-white/60 leading-relaxed">
                        At Carhub, we strip away the unnecessary to focus on what matters: the pure performance and aesthetics of your vehicle.
                        Whether it's a routine service or a complete restoration, we treat every car as if it were our own.
                    </p>
                </div>
            </section>

            <Footer />
        </div>
    );
}
