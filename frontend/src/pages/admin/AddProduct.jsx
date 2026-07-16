import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import { createProduct } from "../../services/products";

function AddProduct() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        brand: "",
        category: "T-Shirts",
        gender: "Unisex",
        sizes: "",
        colors: "",
        stock: "",
        featured: false,
        images: [],
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleImages = (e) => {
        setFormData({
            ...formData,
            images: e.target.files,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();

        data.append("name", formData.name);
        data.append("description", formData.description);
        data.append("price", formData.price);
        data.append("brand", formData.brand);
        data.append("category", formData.category);
        data.append("gender", formData.gender);
        data.append("sizes", formData.sizes);
        data.append("colors", formData.colors);
        data.append("stock", formData.stock);
        data.append("featured", formData.featured);

        for (let i = 0; i < formData.images.length; i++) {
            data.append("images", formData.images[i]);
        }

        try {
            await createProduct(data);
            alert("Product Added Successfully");
            navigate("/admin/products");
        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <Layout>
            <div className="add-product">
                <h1>Add Fashion Product</h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="brand"
                        placeholder="Brand"
                        value={formData.brand}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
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
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                    >
                        <option>Men</option>
                        <option>Women</option>
                        <option>Unisex</option>
                    </select>

                    <input
                        type="text"
                        name="sizes"
                        placeholder="S,M,L,XL"
                        value={formData.sizes}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="colors"
                        placeholder="Black,White,Blue"
                        value={formData.colors}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="stock"
                        placeholder="Stock"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImages}
                        required
                    />

                    <label>
                        <input
                            type="checkbox"
                            name="featured"
                            checked={formData.featured}
                            onChange={handleChange}
                        />
                        Featured Product
                    </label>

                    <button type="submit">
                        Add Product
                    </button>

                </form>
            </div>
        </Layout>
    );
}

export default AddProduct;