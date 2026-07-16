import Layout from "../../components/layout/Layout";

function Home() {
    const categories = [
        "T-Shirts",
        "Shirts",
        "Jeans",
        "Hoodies",
        "Jackets",
        "Shoes",
        "Sneakers",
        "Bags",
    ];

    const products = [
        {
            id: 1,
            name: "Oversized T-Shirt",
            price: 999,
        },
        {
            id: 2,
            name: "Slim Fit Jeans",
            price: 1899,
        },
        {
            id: 3,
            name: "Casual Hoodie",
            price: 1599,
        },
        {
            id: 4,
            name: "Running Shoes",
            price: 2499,
        },
    ];

    return (
        <Layout>
            <section
                style={{
                    background: "#111",
                    color: "#fff",
                    padding: "80px 20px",
                    textAlign: "center",
                    borderRadius: "10px",
                }}
            >
                <h1 style={{ fontSize: "48px" }}>
                    Discover Your Style
                </h1>

                <p style={{ marginTop: "15px" }}>
                    Shop the latest fashion collection for Men & Women.
                </p>

                <button
                    style={{
                        marginTop: "30px",
                        padding: "12px 30px",
                        cursor: "pointer",
                        fontSize: "16px",
                    }}
                >
                    Shop Now
                </button>
            </section>

            <section style={{ marginTop: "60px" }}>
                <h2>Shop By Category</h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                        gap: "20px",
                        marginTop: "25px",
                    }}
                >
                    {categories.map((category) => (
                        <div
                            key={category}
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: "10px",
                                padding: "25px",
                                textAlign: "center",
                                fontWeight: "bold",
                            }}
                        >
                            {category}
                        </div>
                    ))}
                </div>
            </section>

            <section style={{ marginTop: "70px" }}>
                <h2>Featured Products</h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
                        gap: "25px",
                        marginTop: "30px",
                    }}
                >
                    {products.map((product) => (
                        <div
                            key={product.id}
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: "10px",
                                padding: "20px",
                            }}
                        >
                            <div
                                style={{
                                    height: "220px",
                                    background: "#f3f3f3",
                                    borderRadius: "10px",
                                }}
                            />

                            <h3 style={{ marginTop: "15px" }}>
                                {product.name}
                            </h3>

                            <p>₹{product.price}</p>

                            <button
                                style={{
                                    marginTop: "10px",
                                    width: "100%",
                                    padding: "10px",
                                    cursor: "pointer",
                                }}
                            >
                                View Product
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            <section
                style={{
                    marginTop: "80px",
                    background: "#111",
                    color: "#fff",
                    padding: "50px 20px",
                    borderRadius: "10px",
                    textAlign: "center",
                }}
            >
                <h2>Stay Updated</h2>

                <p>
                    Subscribe to get latest fashion updates and offers.
                </p>

                <input
                    type="email"
                    placeholder="Enter your email"
                    style={{
                        marginTop: "20px",
                        padding: "12px",
                        width: "300px",
                        maxWidth: "90%",
                    }}
                />

                <br />

                <button
                    style={{
                        marginTop: "20px",
                        padding: "12px 30px",
                        cursor: "pointer",
                    }}
                >
                    Subscribe
                </button>
            </section>
        </Layout>
    );
}

export default Home;