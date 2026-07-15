import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getProductById } from "../services/ProductService";
import { toast } from "react-toastify";
import "../Styles/BuyNow.css";

function BuyNow() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [product, setProduct] = useState(null);

    const [quantity, setQuantity] = useState(1);


    useEffect(() => {
        loadProduct();
    }, []);


    const loadProduct = async () => {

        try {

            const response = await getProductById(id);

            setProduct(response.data);

        } catch (error) {

            toast.error("Failed to load product");

        }

    };


    const increaseQuantity = () => {

        setQuantity(quantity + 1);

    };


    const decreaseQuantity = () => {

        if (quantity > 1) {

            setQuantity(quantity - 1);

        }

    };


    if (!product) {

        return (
            <>
                <Navbar />

                <h3 className="text-center mt-5">
                    Loading...
                </h3>

            </>
        );

    }


    const total = product.price * quantity;


    return (

        <>
            <Navbar />


            <div className="container py-5">


                <div className="buy-card shadow-lg">


                    <div className="row align-items-center">


                        {/* Product Image */}

                        <div className="col-md-5 p-4">


                            <div className="image-container">


                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="buy-image"
                                />


                            </div>


                        </div>



                        {/* Product Details */}

                        <div className="col-md-7">


                            <div className="product-details">


                                <span className="stock-badge">
                                    ✓ In Stock
                                </span>



                                <h1>
                                    {product.name}
                                </h1>



                                <div className="divider"></div>



                                <p className="label">
                                    Price
                                </p>


                                <h2 className="price">
                                    ₹ {product.price}
                                </h2>




                                <p className="label mt-4">
                                    Select Quantity
                                </p>



                                <div className="quantity-wrapper">


                                    <button
                                        className="quantity-btn minus"
                                        onClick={decreaseQuantity}
                                    >
                                        −
                                    </button>



                                    <span className="quantity">
                                        {quantity}
                                    </span>



                                    <button
                                        className="quantity-btn plus"
                                        onClick={increaseQuantity}
                                    >
                                        +
                                    </button>


                                </div>




                                <div className="total-card">


                                    <span>
                                        Total Amount
                                    </span>


                                    <h2>
                                        ₹ {total}
                                    </h2>


                                </div>




                                <button

                                    className="order-button"

                                    onClick={() =>
                                        navigate("/address", {
                                            state: {
                                                productId: product.id,
                                                quantity: quantity,
                                                totalAmount: total
                                            }
                                        })
                                    }

                                >

                                    🛒 Order Now

                                </button>



                            </div>


                        </div>


                    </div>


                </div>


            </div>


        </>
    );

}


export default BuyNow;