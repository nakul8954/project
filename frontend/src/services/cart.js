import api from "./api";

export const getCart = async () => {
    const { data } = await api.get("/cart");
    return data.cart;
};

export const addToCart = async (cartData) => {
    const { data } = await api.post(
        "/cart",
        cartData
    );

    return data;
};

export const updateCartItem = async (itemId, quantity) => {
    const { data } = await api.put(
        `/cart/${itemId}`,
        { quantity }
    );

    return data;
};

export const removeCartItem = async (itemId) => {
    const { data } = await api.delete(
        `/cart/${itemId}`
    );

    return data;
};

export const clearCart = async () => {
    const { data } = await api.delete("/cart");
    return data;
};