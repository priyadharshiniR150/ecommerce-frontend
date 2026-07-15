import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <Link className="navbar-brand" to="/">
                    E-Commerce
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">

                    <ul className="navbar-nav me-auto">

                       <Link className="nav-link" to="/home">
    Home
</Link>

                        <li className="nav-item">
                            <Link className="nav-link" to="/cart">
                                Cart
                            </Link>
                        </li>
                        <li className="nav-item">
    <Link className="nav-link" to="/orders">
        My Orders
    </Link>
</li>

</ul>
<button className="btn btn-danger btn-sm" style={{ width: "90px" }}
    onClick={logout}>
    Logout
</button>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;