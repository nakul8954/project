import { useEffect, useState } from "react";
import { getProducts } from "../../services/productApi";
import ProductCard from "../../components/ui/ProductCard";

function Products() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [gender, setGender] = useState("");

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        filterProducts();
    }, [products, search, category, gender]);

    const fetchProducts = async () => {
        try {
            const data = await getProducts();

            setProducts(data.products);
            setFilteredProducts(data.products);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const filterProducts = () => {
        let temp = [...products];

        if (search.trim() !== "") {
            temp = temp.filter((product) =>
                product.name
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        if (category !== "") {
            temp = temp.filter(
                (product) => product.category === category
            );
        }

        if (gender !== "") {
            temp = temp.filter(
                (product) => product.gender === gender
            );
        }

        setFilteredProducts(temp);
    };

    if (loading) {
        return (
            <div className="mx-auto max-w-7xl px-6 py-20">
                <h2 className="text-4xl font-bold">
                    Products
                </h2>

                <p className="mt-8">Loading...</p>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-6 py-20">
            <h1 className="mb-10 text-4xl font-bold">
                All Products
            </h1>

            <div className="mb-10 grid gap-4 md:grid-cols-3">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="rounded-lg border p-3"
                />

                <select
                    value={category}
                    onChange={(e) =>
                        setCategory(e.target.value)
                    }
                    className="rounded-lg border p-3"
                >
                    <option value="">All Categories</option>
                    <option>T-Shirts</option>
                    <option>Shirts</option>
                    <option>Jeans</option>
                    <option>Hoodies</option>
                    <option>Jackets</option>
                    <option>Sneakers</option>
                    <option>Shoes</option>
                    <option>Bags</option>
                    <option>Watches</option>
                    <option>Accessories</option>
                </select>

                <select
                    value={gender}
                    onChange={(e) =>
                        setGender(e.target.value)
                    }
                    className="rounded-lg border p-3"
                >
                    <option value="">All Genders</option>
                    <option>Men</option>
                    <option>Women</option>
                    <option>Unisex</option>
                </select>
            </div>

            {filteredProducts.length === 0 ? (
                <div className="py-20 text-center">
                    <h2 className="text-2xl font-semibold">
                        No Products Found
                    </h2>
                </div>
            ) : (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Products;