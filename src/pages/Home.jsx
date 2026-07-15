import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getAllProducts } from "../services/ProductService";
import CartService from "../services/CartService";
import { useNavigate } from "react-router-dom";
import OrderService from "../services/OrderService";
import "../Styles/Home.css";
import { toast } from "react-toastify";


function Home() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
    try {
        const response = await getAllProducts();
        console.log("Products:", response);
        setProducts(response.data);
    } catch (error) {
        console.log("Status:", error.response?.status);
        console.log("Data:", error.response?.data);
        console.log("Full Error:", error);
    }
}; const navigate = useNavigate();

const buyNow = async (productId) => {

    try {

        await OrderService.buyNow(productId);

        navigate("/orders");

    } catch (error) {

        console.log(error);

    }

};
   const addToCart = async (productId) => {
    try {
        await CartService.addToCart(productId);
       toast.success("Product added to cart");
    } catch (error) {
        console.log(error.response?.data);
        toast.error("Failed to add product");
    }
};

   return (
    <>
        <Navbar />

        <div className="container py-4">

           <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="fw-bold">All Products</h2>

    <span className="text-muted">
        {products.length} Products
    </span>
</div>

            <div className="row">

                {products.map((product) => (

                    <div className="col-md-3 mb-4" key={product.id}>

           <div className="card product-card h-100">

                            {product.imageUrl ? (
                               <img
    src={product.imageUrl}
    alt={product.name}
    className="card-img-top product-image"
/>
                            ) : (
                               <img
    src="https://via.placeholder.com/300x250?text=No+Image"
    alt="No Product"
    className="card-img-top product-image"
/>
                            )}

                            <div className="card-body d-flex flex-column">

                                <h5>{product.name}</h5>

                                <h6 className="text-success">
                                    ₹ {product.price}
                                </h6>

                                <div className="mt-auto d-flex gap-2">

                                    <button
    className="btn btn-success ms-2"
   onClick={() => navigate(`/buy-now/${product.id}`)}
>
    Buy Now
</button>

                                    <button
    className="btn btn-primary"
    onClick={() => addToCart(product.id)}
>
    Add Cart
</button>

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    </>
);
}

export default Home;