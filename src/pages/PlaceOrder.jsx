import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import OrderService from "../services/OrderService";
import { toast } from "react-toastify";

function PlaceOrder() {

    const location = useLocation();
    const navigate = useNavigate();

    const address = location.state?.address;
    const cartItems = location.state?.cartItems || [];

    const totalAmount = cartItems.reduce(
        (sum, item) => sum + item.totalPrice,
        0
    );

    const placeOrder = async () => {

        try {

            const response = await OrderService.placeOrder("COD");

            alert(response.data.message);

            navigate("/orders");

        } catch (error) {

            console.log(error);

              toast.error("Failed to place order");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                <div className="card shadow p-4">

                    <h3>Order Summary</h3>

                    <hr />

                    <h5>Delivery Address</h5>

                    <p>
                        <b>{address.fullName}</b>
                    </p>

                    <p>
                        {address.house}, {address.street}
                    </p>

                    <p>
                        {address.city},
                        {" "}
                        {address.state}
                    </p>

                    <p>
                        PIN : {address.pincode}
                    </p>

                    <hr />

                    <h5>Products</h5>

                    {cartItems.map((item) => (

                        <div
                            key={item.id}
                            className="d-flex justify-content-between border-bottom py-2"
                        >

                            <div>

                                <b>{item.productName}</b>

                                <br />

                                Qty : {item.quantity}

                            </div>

                            <div>

                                ₹ {item.totalPrice}

                            </div>

                        </div>

                    ))}

                    <hr />

                    <h4 className="text-end">

                        Total : ₹ {totalAmount}

                    </h4>

                    <button
                        className="btn btn-success w-100 mt-4"
                        onClick={placeOrder}
                    >
                        Place Order
                    </button>

                </div>

            </div>

        </>

    );

}

export default PlaceOrder;