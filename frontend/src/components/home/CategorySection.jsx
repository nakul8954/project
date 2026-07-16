import { Link } from "react-router-dom";

function CategorySection() {
    const categories = [
        {
            name: "Men",
            image:
                "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop",
        },
        {
            name: "Women",
            image:
                "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&auto=format&fit=crop",
        },
        {
            name: "Shoes",
            image:
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop",
        },
        {
            name: "Accessories",
            image:
                "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&auto=format&fit=crop",
        },
    ];

    return (
        <section className="mx-auto max-w-7xl px-6 py-16">
            <div className="mb-10 text-center">
                <h2 className="text-4xl font-bold">Shop by Category</h2>
                <p className="mt-3 text-gray-500">
                    Find your favorite fashion collection.
                </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((category) => (
                    <Link
                        key={category.name}
                        to={`/products?category=${category.name}`}
                        className="group overflow-hidden rounded-2xl shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <div className="h-80 overflow-hidden">
                            <img
                                src={category.image}
                                alt={category.name}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                        </div>

                        <div className="bg-white p-5 text-center">
                            <h3 className="text-xl font-semibold">
                                {category.name}
                            </h3>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default CategorySection;