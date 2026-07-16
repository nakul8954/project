import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import { getProducts } from "../../services/products";

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const data = await getProducts();

            setProducts(data.products || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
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
                <h1>All Products</h1>

                {products.length === 0 ? (
                    <h2>No Products Found</h2>
                ) : (
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fill, minmax(250px, 1fr))",
                            gap: "25px",
                            marginTop: "25px",
                        }}
                    >
                        {products.map((product) => (
                            <div
                                key={product._id}
                                style={{
                                    border: "1px solid #ddd",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    padding: "15px",
                                }}
                            >
                                <Link to={`/product/${product._id}`}>
                                    <img
                                        src={product.images?.[0]?.url}
                                        alt={product.name}
                                        style={{
                                            width: "100%",
                                            height: "250px",
                                            objectFit: "cover",
                                        }}
                                    />
                                </Link>

                                <h3>{product.name}</h3>

                                <p>{product.brand}</p>

                                <h2>₹{product.price}</h2>

                                <Link to={`/product/${product._id}`}>
                                    <button
                                        style={{
                                            width: "100%",
                                            padding: "10px",
                                            marginTop: "10px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        View Details
                                    </button>
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}

export default Products;