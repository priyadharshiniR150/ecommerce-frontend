import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/AuthService";
import "../Styles/Auth.css";
import { toast } from "react-toastify";
function Login() {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await login({
            email,
            password
        });

        localStorage.setItem("token", response.data.token);

        toast.success("Login successful");

        navigate("/home");

    } catch (error) {
        toast.error("Invalid email or password");
    }
};
  return (
  <div className="auth-container">

    <div className="auth-card">

      <h2 className="auth-title">
        Welcome Back
      </h2>

      <form onSubmit={handleLogin}>

        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Sign In
        </button>

        <p className="mt-3 text-center">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </form>

    </div>

  </div>
);

}


export default Login;