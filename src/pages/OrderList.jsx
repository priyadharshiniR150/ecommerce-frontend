import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import OrderService from "../services/OrderService";

function OrderList() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {

    try {

        const response = await OrderService.getOrders();

        const uniqueOrders = response.data.filter(
            (order, index, self) =>
                index === self.findIndex(
                    o => o.orderId === order.orderId
                )
        );

        setOrders(uniqueOrders);

    } catch (error) {

        console.log(error);

    }

};
    
const navigate = useNavigate();

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <h2 className="mb-4">My Orders</h2>

                {orders.map((order) => (

                    <div className="card shadow mb-4" key={order.orderId}>

                        <div className="row g-0">
<div className="col-md-3">

    <img
        src={order.imageUrl}
        alt={order.productName}
        className="img-fluid rounded-start"
        style={{
            height: "180px",
            width: "100%",
            objectFit: "cover"
        }}
    />

</div>

<div className="col-md-9 p-3">

    <h4>{order.productName}</h4>

    <p>Quantity : {order.quantity}</p>

    <p>Price : ₹ {order.price}</p>

    <p>Total : ₹ {order.totalAmount}</p>

    <p>Payment : {order.paymentMethod}</p>

    <p>Status : {order.status}</p>

    <p>
        Delivery Address :
        {order.house},
        {order.street},
        {order.city},
        {order.state} - {order.pincode}
    </p>

    <p>Ordered On : {order.orderDate}</p>

    <button
        className="btn btn-primary mt-2"
        onClick={() => navigate(`/orders/${order.orderId}`)}
    >
        View Details
    </button>

</div>


                        </div>

                    </div>

                ))}

            </div>

        </>
    );

}

export default OrderList;