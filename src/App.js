import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Address from "./pages/Address";
import PlaceOrder from "./pages/PlaceOrder";
import OrderList from "./pages/OrderList";
import Payment from "./pages/Payment";
import OrderDetails from "./pages/OrderDetails";
import "./Styles/OrderDetails.css";
import BuyNow from "./pages/BuyNow";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  return (
  <>
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/home" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/address" element={<Address />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/place-order" element={<PlaceOrder />} />
      <Route path="/orders" element={<OrderList />} />
      <Route path="/orders/:id" element={<OrderDetails />} />
      <Route path="/buy-now/:id" element={<BuyNow />} />
    </Routes>

    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      closeOnClick
      pauseOnHover
      theme="colored"
    />
  </>
);
}

export default App;