import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import CartService from "../services/CartService";
import { toast } from "react-toastify";
import "../Styles/Cart.css";

function Cart() {

    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        loadCart();
    }, []);


    const loadCart = async () => {

        try {

            const response = await CartService.getCartItems();

            setCartItems(response.data);

        } catch (error) {

            console.log(error);

        }

    };


    const totalAmount = cartItems.reduce(
        (sum, item) => sum + item.totalPrice,
        0
    );


    const increaseQuantity = async (item) => {

        try {

            await CartService.updateCart(
                item.id,
                item.quantity + 1
            );

            loadCart();

        } catch(error){

            console.log(error);

        }

    };


    const decreaseQuantity = async(item)=>{

        if(item.quantity <= 1)
            return;


        try{

            await CartService.updateCart(
                item.id,
                item.quantity - 1
            );

            loadCart();

        }catch(error){

            console.log(error);

        }

    };


    const removeItem = async(item)=>{

        try{

            await CartService.removeCartItem(item.id);


            setCartItems(prev =>
                prev.filter(cart=>cart.id !== item.id)
            );


            toast.success("Item removed");

        }catch(error){

            toast.error("Remove failed");

        }

    };


    const buyNow = (item)=>{

        navigate(`/buy-now/${item.productId}`);

    };


    const placeOrder = ()=>{

        navigate("/address",{
            state:{
                cartItems
            }
        });

    };



return (

<>

<Navbar/>


<div className="cart-container">


<h2 className="cart-title">
    Shopping Cart
</h2>



{
cartItems.length===0 ?

<div className="empty-cart">

<h3>Your cart is empty</h3>

<button 
className="continue-btn"
onClick={()=>navigate("/")}
>
Continue Shopping
</button>

</div>


:


<div className="cart-layout">



<div className="cart-products">


{
cartItems.map(item=>(


<div 
className="cart-card"
key={item.id}
>


<div className="image-section">


<img
src={item.imageUrl}
alt={item.productName}
/>


</div>



<div className="product-info">


<h3>
{item.productName}
</h3>


<h4 className="price">
₹ {item.productPrice}
</h4>



<div className="quantity-box">


<button
onClick={()=>decreaseQuantity(item)}
>
-
</button>


<span>
{item.quantity}
</span>


<button
onClick={()=>increaseQuantity(item)}
>
+
</button>


</div>



<h5>
Total : 
<span>
 ₹ {item.totalPrice}
</span>
</h5>



<div className="action-buttons">


<button
className="remove-btn"
onClick={()=>removeItem(item)}
>
Remove
</button>


<button
className="buy-btn"
onClick={()=>buyNow(item)}
>
Buy Now
</button>


</div>


</div>


</div>


))

}


</div>




<div className="summary-card">


<h3>
Order Summary
</h3>


<div className="line"></div>


<div className="summary-row">

<span>
Items
</span>

<span>
{cartItems.length}
</span>

</div>



<div className="summary-row">

<span>
Total Amount
</span>

<span className="total-price">
₹ {totalAmount}
</span>

</div>



<button
className="checkout-btn"
onClick={placeOrder}
>
Proceed To Checkout
</button>


</div>



</div>

}


</div>


</>

);

}

export default Cart;