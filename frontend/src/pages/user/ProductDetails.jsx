import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../services/productApi";

function ProductDetails() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const data = await getProductById(id);

            setProduct(data.product);

            if (data.product.sizes.length > 0) {
                setSelectedSize(data.product.sizes[0]);
            }

            if (data.product.colors.length > 0) {
                setSelectedColor(data.product.colors[0]);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = () => {
        alert("Cart API next banayenge.");
    };

    const addToWishlist = () => {
        alert("Wishlist API next banayenge.");
    };

    if (loading) {
        return (
            <div className="mx-auto max-w-7xl px-6 py-20">
                <h2 className="text-3xl font-bold">
                    Loading...
                </h2>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="mx-auto max-w-7xl px-6 py-20">
                <h2 className="text-3xl font-bold">
                    Product Not Found
                </h2>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="grid gap-12 md:grid-cols-2">
                <div>
                    <img
                        src={product.images?.[0]?.url}
                        alt={product.name}
                        className="w-full rounded-xl border"
                    />
                </div>

                <div>
                    <h1 className="text-4xl font-bold">
                        {product.name}
                    </h1>

                    <p className="mt-3 text-gray-500">
                        {product.brand}
                    </p>

                    <h2 className="mt-5 text-3xl font-bold">
                        ₹{product.price}
                    </h2>

                    <p className="mt-6 text-gray-700">
                        {product.description}
                    </p>

                    <div className="mt-6">
                        <h3 className="mb-2 font-semibold">
                            Category
                        </h3>

                        <p>{product.category}</p>
                    </div>

                    <div className="mt-6">
                        <h3 className="mb-2 font-semibold">
                            Size
                        </h3>

                        <select
                            value={selectedSize}
                            onChange={(e) =>
                                setSelectedSize(
                                    e.target.value
                                )
                            }
                            className="rounded-lg border p-3"
                        >
                            {product.sizes.map((size) => (
                                <option
                                    key={size}
                                    value={size}
                                >
                                    {size}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mt-6">
                        <h3 className="mb-2 font-semibold">
                            Color
                        </h3>

                        <select
                            value={selectedColor}
                            onChange={(e) =>
                                setSelectedColor(
                                    e.target.value
                                )
                            }
                            className="rounded-lg border p-3"
                        >
                            {product.colors.map((color) => (
                                <option
                                    key={color}
                                    value={color}
                                >
                                    {color}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mt-6">
                        <h3 className="mb-2 font-semibold">
                            Quantity
                        </h3>

                        <input
                            type="number"
                            min="1"
                            max={product.stock}
                            value={quantity}
                            onChange={(e) =>
                                setQuantity(
                                    Number(e.target.value)
                                )
                            }
                            className="w-24 rounded-lg border p-3"
                        />
                    </div>

                    <div className="mt-6">
                        <p>
                            <strong>Stock:</strong>{" "}
                            {product.stock}
                        </p>

                        <p>
                            <strong>Rating:</strong>{" "}
                            {product.rating}
                        </p>
                    </div>

                    <div className="mt-8 flex gap-4">
                        <button
                            onClick={addToCart}
                            className="rounded-lg bg-black px-6 py-3 text-white"
                        >
                            Add To Cart
                        </button>

                        <button
                            onClick={addToWishlist}
                            className="rounded-lg border border-black px-6 py-3"
                        >
                            Wishlist
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;