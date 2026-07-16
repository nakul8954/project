import api from "./api";

export const getProducts = async () => {
    const { data } = await api.get("/products");
    return data.products;
};

export const getProductById = async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data.product;
};

export const createProduct = async (productData) => {
    const { data } = await api.post(
        "/products",
        productData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return data;
};

export const updateProduct = async (id, productData) => {
    const { data } = await api.put(
        `/products/${id}`,
        productData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return data;
};

export const deleteProduct = async (id) => {
    const { data } = await api.delete(`/products/${id}`);
    return data;
};

export const searchProducts = async (keyword) => {
    const { data } = await api.get(
        `/products/search/${keyword}`
    );

    return data.products;
};

export const getProductsByCategory = async (category) => {
    const { data } = await api.get(
        `/products/category/${category}`
    );

    return data.products;
};

export const getFeaturedProducts = async () => {
    const { data } = await api.get(
        "/products/featured"
    );

    return data.products;
};