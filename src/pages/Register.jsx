 
 import { useState } from "react";
import AuthService from "../services/AuthService";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

 function Register() {
      const navigate = useNavigate();

    const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "CUSTOMER"
});


const handleChange = (e) => {
    setUser({
        ...user,
        [e.target.name]: e.target.value
    });
};


const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        await AuthService.register(user);

        toast.success("Registration successful");

        setUser({
            username: "",
            email: "",
            password: "",
            role: "CUSTOMER"
        });

       
        setTimeout(() => {
            navigate("/login");
        }, 1500);

    } catch (error) {
        console.log(error);
        toast.error("Registration failed");
    }
};
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow">

            <div className="card-header text-center">
              <h3>Register</h3>
            </div>

            <div className="card-body">

            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Username</label>
                 <input type="text"
                  className="form-control"
                   name="username"
                    value={user.username}
                     onChange={handleChange}
                      placeholder="Enter Username"
                      />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
  type="email"
  className="form-control"
  name="email"
  value={user.email}
  onChange={handleChange}
  placeholder="Enter Email"
/>
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
  type="password"
  className="form-control"
  name="password"
  value={user.password}
  onChange={handleChange}
  placeholder="Enter Password"
/>
                </div>

                <div className="mb-3">
                  <label className="form-label">Role</label>

                 <select
  className="form-select"
  name="role"
  value={user.role}
  onChange={handleChange}
>
  <option value="CUSTOMER">CUSTOMER</option>
  <option value="ADMIN">ADMIN</option>
</select>
                </div>
<button type="submit" className="btn btn-success w-100">
    Register
</button>
<p className="mt-3 text-center">
    Already have an account?{" "}
    <Link to="/login">Sign In</Link>
</p>

              </form>

            </div><nav></nav>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Register;