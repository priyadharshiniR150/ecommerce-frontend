import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import OrderService from "../services/OrderService";
import "../Styles/OrderDetails.css";

function OrderDetails() {

    const { id } = useParams();

    const [order, setOrder] = useState(null);

    useEffect(() => {
        loadOrder();
    }, []);

    const loadOrder = async () => {

        try {

            const response = await OrderService.getOrderById(id);

            setOrder(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    if (!order) {

        return (
            <>
                <Navbar />
                <h3 className="text-center mt-5">
                    Loading...
                </h3>
            </>
        );

    }

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                <div className="card shadow p-4">

                    <div className="row">

                        <div className="col-md-4">

                            <img
                                src={order.imageUrl}
                                alt={order.productName}
                                className="img-fluid rounded"
                                style={{
                                    height: "300px",
                                    width: "100%",
                                    objectFit: "cover"
                                }}
                            />

                        </div>

                        <div className="col-md-8">

                            <h2>{order.productName}</h2>

                            <hr />

                            <h5>Quantity : {order.quantity}</h5>

                            <h5>Price : ₹ {order.price}</h5>

                            <h5>Total : ₹ {order.totalAmount}</h5>

                            <h5>
                                Payment :
                                {" "}
                                {order.paymentMethod}
                            </h5>

                            <h5>
                                Status :
                                {" "}
                                {order.status}
                            </h5>
                            <hr />

<h4 className="mb-4">Order Tracking</h4>

<div className="tracking-container">

    <div className="tracking-line"></div>

    {[
        "Confirmed",
        "Packed",
        "Shipped",
        "Out For Delivery",
        "Delivered"
    ].map((step, index) => (

        <div className="tracking-step" key={index}>

            <div className="tracking-circle"></div>

            <small>{step}</small>

        </div>

    ))}

</div>

                            <h5>
                                Ordered On :
                                {" "}
                                {order.orderDate}
                            </h5>

                            <hr />

                            <h4>
                                Delivery Address
                            </h4>

                            <p>
    <b>{order.fullName}</b>
</p>

<p>
    {order.house},
    {" "}
    {order.street}
</p>

<p>
    {order.city},
    {" "}
    {order.state}
</p>

<p>
    {order.pincode}
</p>

<p>
    Mobile :
    {" "}
    {order.mobileNumber}
</p>

                            <div
                                className="alert alert-success mt-3"
                            >
                                {order.message}
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    );

}

export default OrderDetails;