import { useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import {
    getWishlist,
    removeFromWishlist,
} from "../../services/wishlist";
import { addToCart } from "../../services/cart";

function Wishlist() {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {
        try {
            const wishlist = await getWishlist();

            if (wishlist && wishlist.products) {
                setWishlistItems(wishlist.products);
            } else {
                setWishlistItems([]);
            }
        } catch (error) {
            console.log(error);
            setWishlistItems([]);
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async (productId) => {
        try {
            await removeFromWishlist(productId);

            setWishlistItems((prev) =>
                prev.filter((item) => item._id !== productId)
            );
        } catch (error) {
            console.log(error);
        }
    };

    const handleAddToCart = async (product) => {
        try {
            await addToCart({
                product: product._id,
                quantity: 1,
                size: product.sizes?.[0] || "",
                color: product.colors?.[0] || "",
            });

            alert("Product added to cart");
        } catch (error) {
            console.log(error);
            alert("Failed to add product");
        }
    };

    if (loading) {
        return (
            <Layout>
                <h2 style={{ textAlign: "center", marginTop: "40px" }}>
                    Loading...
                </h2>
            </Layout>
        );
    }

    return (
        <Layout>
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "30px auto",
                    padding: "20px",
                }}
            >
                <h1 style={{ marginBottom: "25px" }}>
                    My Wishlist
                </h1>

                {wishlistItems.length === 0 ? (
                    <h2>Your Wishlist is Empty</h2>
                ) : (
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fill,minmax(250px,1fr))",
                            gap: "25px",
                        }}
                    >
                        {wishlistItems.map((item) => (
                            <div
                                key={item._id}
                                style={{
                                    border: "1px solid #ddd",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    background: "#fff",
                                }}
                            >
                                <img
                                    src={item.images?.[0]?.url}
                                    alt={item.name}
                                    style={{
                                        width: "100%",
                                        height: "250px",
                                        objectFit: "cover",
                                    }}
                                />

                                <div style={{ padding: "15px" }}>
                                    <h3>{item.name}</h3>

                                    <p>{item.brand}</p>

                                    <h2>₹{item.price}</h2>

                                    <button
                                        onClick={() =>
                                            handleAddToCart(item)
                                        }
                                        style={{
                                            width: "100%",
                                            padding: "10px",
                                            marginTop: "10px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        Add To Cart
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleRemove(item._id)
                                        }
                                        style={{
                                            width: "100%",
                                            padding: "10px",
                                            marginTop: "10px",
                                            background: "#dc2626",
                                            color: "#fff",
                                            border: "none",
                                            cursor: "pointer",
                                        }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}

export default Wishlist;