import api from "../api/axios";

export const getAllProducts = () => {
    return api.get("/products");
};
export const getProductById = (id) => {
    return api.get(`/products/${id}`);
};