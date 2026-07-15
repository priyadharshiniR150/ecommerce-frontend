import api from "../api/axios";

const addToCart = (productId) => {
    return api.post("/cart/add", {
        productId: productId,
        quantity: 1
    });
};

const getCartItems = () => api.get("/cart/list");

const removeCartItem = (id) => api.delete(`/cart/remove/${id}`);
const updateCart = (id, quantity) => {
    return api.put(`/cart/update/${id}`, {
        quantity: quantity
    });
};

export default {
    addToCart,
    getCartItems,
    removeCartItem,
        updateCart

};