import api from "./api";

export const createOrder = async (orderData) => {
    const { data } = await api.post(
        "/orders",
        orderData
    );

    return data;
};

export const getMyOrders = async () => {
    const { data } = await api.get(
        "/orders/myorders"
    );

    return data.orders;
};

export const getOrderById = async (id) => {
    const { data } = await api.get(
        `/orders/${id}`
    );

    return data.order;
};

export const getAllOrders = async () => {
    const { data } = await api.get(
        "/orders"
    );

    return data.orders;
};

export const updateOrderStatus = async (
    id,
    orderStatus,
    paymentStatus
) => {
    const { data } = await api.put(
        `/orders/${id}`,
        {
            orderStatus,
            paymentStatus,
        }
    );

    return data;
};

export const deleteOrder = async (id) => {
    const { data } = await api.delete(
        `/orders/${id}`
    );

    return data;
};