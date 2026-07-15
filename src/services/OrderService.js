import api from "../api/axios";

const placeOrder = (paymentMethod) => {
    return api.post("/orders/placeOrder", {
        paymentMethod
    });
};

const buyNow = (data) => {
    return api.post("/orders/buyNow", data);
};

const getOrders = () => {
    return api.get("/orders/list");
};

const getOrderById = (id) => {
    return api.get(`/orders/${id}`);
};

export default {
    placeOrder,
    buyNow,
    getOrders,
    getOrderById
};