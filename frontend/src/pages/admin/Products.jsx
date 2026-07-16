import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import { getProducts, deleteProduct } from "../../services/products";

function Products() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            await deleteProduct(id);
            fetchProducts();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <Layout>
            <div className="admin-products">
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "20px",
                    }}
                >
                    <h1>Manage Products</h1>

                    <button
                        onClick={() =>
                            navigate("/admin/products/add")
                        }
                    >
                        Add Product
                    </button>
                </div>

                <table
                    border="1"
                    cellPadding="10"
                    width="100%"
                >
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Brand</th>
                            <th>Category</th>
                            <th>Gender</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id}>
                                <td>
                                    <img
                                        src={product.images?.[0]?.url}
                                        alt={product.name}
                                        width="70"
                                    />
                                </td>

                                <td>{product.name}</td>
                                <td>{product.brand}</td>
                                <td>{product.category}</td>
                                <td>{product.gender}</td>
                                <td>₹{product.price}</td>
                                <td>{product.stock}</td>

                                <td>
                                    <button
                                        onClick={() =>
                                            navigate(
                                                `/admin/products/edit/${product._id}`
                                            )
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(product._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}

export default Products;