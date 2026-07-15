    import { useState } from "react";
    import { useNavigate, useLocation } from "react-router-dom";
    import Navbar from "../components/Navbar";
    import { toast } from "react-toastify";

    function Address() {

        const navigate = useNavigate();
        const location = useLocation();


    const cartItems = location.state?.cartItems || [];
        const productId = location.state?.productId;
    const quantity = location.state?.quantity;
    const totalAmount = location.state?.totalAmount;

        const [address, setAddress] = useState({
            fullName: "",
            mobile: "",
            house: "",
            street: "",
            landmark: "",
            city: "",
            state: "",
            pincode: "",
            addressType: "Home"
        });
        

        const states = [
            "Andhra Pradesh",
            "Arunachal Pradesh",
            "Assam",
            "Bihar",
            "Chhattisgarh",
            "Goa",
            "Gujarat",
            "Haryana",
            "Himachal Pradesh",
            "Jharkhand",
            "Karnataka",
            "Kerala",
            "Madhya Pradesh",
            "Maharashtra",
            "Manipur",
            "Meghalaya",
            "Mizoram",
            "Nagaland",
            "Odisha",
            "Punjab",
            "Rajasthan",
            "Sikkim",
            "Tamil Nadu",
            "Telangana",
            "Tripura",
            "Uttar Pradesh",
            "Uttarakhand",
            "West Bengal",
            "Andaman and Nicobar Islands",
            "Chandigarh",
            "Dadra and Nagar Haveli and Daman and Diu",
            "Delhi",
            "Jammu and Kashmir",
            "Ladakh",
            "Lakshadweep",
            "Puducherry"
        ];

        const handleChange = (e) => {
            setAddress({
                ...address,
                [e.target.name]: e.target.value
            });
        };

    const saveAddress = () => {

       toast.success("Address saved successfully!");

        navigate("/payment", {
            state: {
                address,
                cartItems,
                productId,
                quantity,
                totalAmount
            }
        });

    };

        

    return (
        <>
            <Navbar />

            <div
                className="container d-flex justify-content-center align-items-center py-5"
                style={{ minHeight: "90vh" }}
            >
                <div
                    className="card border-0 shadow-lg"
                    style={{
                        maxWidth: "600px",
                        width: "100%",
                        borderRadius: "20px"
                    }}
                >
                    <div className="card-body p-4">

                        <h3 className="text-center fw-bold mb-2">
                            Delivery Address
                        </h3>

                        <p className="text-center text-muted mb-4">
                            Please enter your delivery details
                        </p>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Full Name
                            </label>

                            <input
                                type="text"
                                className="form-control form-control-lg"
                                name="fullName"
                                placeholder="Enter Full Name"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Mobile Number
                            </label>

                            <input
                                type="text"
                                className="form-control form-control-lg"
                                name="mobile"
                                placeholder="Enter Mobile Number"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                House No / Building
                            </label>

                            <input
                                type="text"
                                className="form-control form-control-lg"
                                name="house"
                                placeholder="House No / Flat / Building"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Street
                            </label>

                            <input
                                type="text"
                                className="form-control form-control-lg"
                                name="street"
                                placeholder="Street Name"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Landmark (Optional)
                            </label>

                            <input
                                type="text"
                                className="form-control form-control-lg"
                                name="landmark"
                                placeholder="Nearby Landmark"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label fw-semibold">
                                    City
                                </label>

                                <input
                                    type="text"
                                    className="form-control form-control-lg"
                                    name="city"
                                    placeholder="City"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label fw-semibold">
                                    PIN Code
                                </label>

                                <input
                                    type="text"
                                    className="form-control form-control-lg"
                                    name="pincode"
                                    placeholder="PIN Code"
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                State
                            </label>

                            <select
                                className="form-select form-select-lg"
                                name="state"
                                onChange={handleChange}
                            >
                                <option value="">
                                    Select State
                                </option>

                                {states.map((state) => (
                                    <option
                                        key={state}
                                        value={state}
                                    >
                                        {state}
                                    </option>
                                ))}

                            </select>

                        </div>

                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Address Type
                            </label>

                            <select
                                className="form-select form-select-lg"
                                name="addressType"
                                onChange={handleChange}
                            >
                                <option value="Home">🏠 Home</option>
                                <option value="Work">🏢 Work</option>
                            </select>

                        </div>

                        <button
                            className="btn btn-primary w-100 py-3 fw-bold"
                            style={{
                                borderRadius: "12px",
                                transition: "0.3s"
                            }}
                            onMouseOver={(e) =>
                                e.target.style.transform = "scale(1.02)"
                            }
                            onMouseOut={(e) =>
                                e.target.style.transform = "scale(1)"
                            }
                            onClick={saveAddress}
                        >
                            Save Address
                        </button>

                    </div>
                </div>
            </div>
        </>
    );

    }

    export default Address;