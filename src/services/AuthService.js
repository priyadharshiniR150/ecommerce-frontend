import api from "../api/axios";

export const login = (data) => {
    return api.post("/users/login", data);
};

export const register = (data) => {
    return api.post("/users/register", data);
};

const AuthService = {
    register,
    login,
};

export default AuthService;