import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFeaturedProducts } from "../../services/productApi";
import ProductCard from "../ui/ProductCard";

function TrendingSection() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                const data = await getFeaturedProducts();
                setProducts(data.products);
            } catch (err) {
                console.error(err);
                setError("Failed to load featured products.");
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedProducts();
    }, []);

    if (loading) {
        return (
            <section className="mx-auto max-w-7xl px-6 py-20">
                <h2 className="mb-8 text-4xl font-bold">
                    Trending Collection
                </h2>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {[...Array(4)].map((_, index) => (
                        <div
                            key={index}
                            className="h-[420px] animate-pulse rounded-2xl bg-gray-200"
                        />
                    ))}
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="mx-auto max-w-7xl px-6 py-20">
                <h2 className="mb-8 text-4xl font-bold">
                    Trending Collection
                </h2>

                <p className="text-center text-red-600">
                    {error}
                </p>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-7xl px-6 py-20">
            <div className="mb-10 flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-bold">
                        Trending Collection
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Handpicked featured products just for you.
                    </p>
                </div>

                <Link
                    to="/products"
                    className="rounded-lg border border-black px-5 py-2 font-medium transition hover:bg-black hover:text-white"
                >
                    View All
                </Link>
            </div>

            {products.length === 0 ? (
                <div className="py-16 text-center">
                    <h3 className="text-2xl font-semibold">
                        No Featured Products
                    </h3>

                    <p className="mt-2 text-gray-500">
                        Featured products will appear here.
                    </p>
                </div>
            ) : (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default TrendingSection;