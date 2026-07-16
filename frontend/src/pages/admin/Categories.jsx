import { useState } from "react";
import Layout from "../../components/layout/Layout";

function Categories() {
    const [categories] = useState([
        "T-Shirts",
        "Shirts",
        "Jeans",
        "Hoodies",
        "Jackets",
        "Sneakers",
        "Shoes",
        "Bags",
        "Watches",
        "Accessories",
    ]);

    return (
        <Layout>
            <div className="categories-page">
                <h1>Manage Categories</h1>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))",
                        gap: "20px",
                        marginTop: "30px",
                    }}
                >
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: "10px",
                                padding: "20px",
                                textAlign: "center",
                                fontWeight: "bold",
                                cursor: "pointer",
                            }}
                        >
                            {category}
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
}

export default Categories;