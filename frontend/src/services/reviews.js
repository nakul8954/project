import api from "./api";

export const addReview = async (reviewData) => {
    const { data } = await api.post(
        "/reviews",
        reviewData
    );

    return data;
};

export const getProductReviews = async (productId) => {
    const { data } = await api.get(
        `/reviews/${productId}`
    );

    return data.reviews;
};

export const updateReview = async (
    reviewId,
    reviewData
) => {
    const { data } = await api.put(
        `/reviews/${reviewId}`,
        reviewData
    );

    return data;
};

export const deleteReview = async (reviewId) => {
    const { data } = await api.delete(
        `/reviews/${reviewId}`
    );

    return data;
};