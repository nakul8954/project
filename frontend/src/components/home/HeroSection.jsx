import { Link } from "react-router-dom";

function HeroSection() {
    return (
        <section
            className="relative h-[90vh] bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1523381210434-271e8be1f52?q=80&w=1600&auto=format&fit=crop')",
            }}
        >
            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
                <div className="max-w-xl text-white">
                    <p className="mb-4 text-lg uppercase tracking-[6px]">
                        New Collection 2026
                    </p>

                    <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
                        Discover Your
                        <br />
                        Perfect Style
                    </h1>

                    <p className="mb-8 text-lg text-gray-200">
                        Upgrade your wardrobe with premium fashion,
                        trending styles, and unbeatable comfort.
                    </p>

                    <div className="flex gap-4">
                        <Link
                            to="/products"
                            className="rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
                        >
                            Shop Now
                        </Link>

                        <Link
                            to="/products"
                            className="rounded-lg border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-black"
                        >
                            Explore
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;