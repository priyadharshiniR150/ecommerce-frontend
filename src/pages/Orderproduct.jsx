import { useState } from "react";
import "./OrderProduct.css";

function OrderProductCard({ product }) {

    const [quantity, setQuantity] = useState(1);


    const increase = () => {
        setQuantity(quantity + 1);
    };


    const decrease = () => {
        if(quantity > 1){
            setQuantity(quantity - 1);
        }
    };


    const totalPrice = product.price * quantity;


    return (

        <div className="order-page">


            <div className="order-card">


                {/* Product Image */}

                <div className="product-image">

                    <img
                        src={product.imageUrl}
                        alt={product.name}
                    />

                </div>



                {/* Product Details */}

                <div className="product-details">


                    <h1>
                        {product.name}
                    </h1>


                    <div className="line"></div>


                    <h2>
                        Price : ₹ {product.price}
                    </h2>



                    <div className="quantity-section">


                        <button
                            className="minus-btn"
                            onClick={decrease}
                        >
                            -
                        </button>


                        <span>
                            {quantity}
                        </span>


                        <button
                            className="plus-btn"
                            onClick={increase}
                        >
                            +
                        </button>


                    </div>



                    <div className="line"></div>



                    <h1>
                        Total : ₹ {totalPrice}
                    </h1>



                    <button className="order-button">
                        Order Now
                    </button>


                </div>


            </div>


        </div>

    );

}

export default OrderProductCard;