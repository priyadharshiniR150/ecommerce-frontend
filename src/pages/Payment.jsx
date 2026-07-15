import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import OrderService from "../services/OrderService";
import { toast } from "react-toastify";

function Payment() {

    const location = useLocation();
    const navigate = useNavigate();

    const address = location.state?.address;
    const cartItems = location.state?.cartItems || [];

const productId = location.state?.productId;
const quantity = location.state?.quantity;
const buyNowTotal = location.state?.totalAmount;

    const [paymentMethod, setPaymentMethod] = useState("COD");

    const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.totalPrice,
    0
);

const totalAmount = buyNowTotal || cartTotal;
    const placeOrder = async () => {

    try {

const response = await OrderService.buyNow({
    productId,
    quantity,
    paymentMethod
});

               toast.success("Order placed successfully!");

            navigate("/home", { replace: true });


    }catch (error) {

    console.log(error);

    console.log(error.response);

    console.log(error.response?.data);

      toast.error("Failed to place order");
;

}

};
    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <div className="card shadow p-4">

                    <h2 className="mb-4">
                        Payment
                    </h2>

                    <h4>Delivery Address</h4>

                    <p>
                        <b>{address?.fullName}</b>
                    </p>

                    <p>
                        {address?.house},
                        {" "}
                        {address?.street}
                    </p>

                    <p>
                        {address?.city},
                        {" "}
                        {address?.state}
                    </p>

                    <p>
                        {address?.pincode}
                    </p>

                    <hr />

                    <h4>Payment Method</h4>

                    <div className="form-check">

                        <input
                            type="radio"
                            className="form-check-input"
                            checked={paymentMethod === "COD"}
                            onChange={() => setPaymentMethod("COD")}
                        />

                        <label className="form-check-label">
                            Cash On Delivery
                        </label>

                    </div>

                    <div className="form-check">

                        <input
                            type="radio"
                            className="form-check-input"
                            checked={paymentMethod === "UPI"}
                            onChange={() => setPaymentMethod("UPI")}
                        />

                        <label className="form-check-label">
                            UPI
                        </label>

                    </div>

                    <div className="form-check">

                        <input
                            type="radio"
                            className="form-check-input"
                            checked={paymentMethod === "CARD"}
                            onChange={() => setPaymentMethod("CARD")}
                        />

                        <label className="form-check-label">
                            Credit / Debit Card
                        </label>

                    </div>

                    <hr />

                    <h3>
                        Total : ₹ {totalAmount}
                    </h3>

                    <button
                        className="btn btn-success w-100 mt-3"
                        onClick={placeOrder}
                    >
                        Place Order
                    </button>

                </div>

            </div>

        </>
    );

}

export default Payment;