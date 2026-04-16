
import { useCart } from '../context/CartContext'; 
const Checkout = () => {
  const { cartItems, removeFromCart, ClearCart, UpdateQuantity ,getCartTotal} = useCart();
const total=getCartTotal();

function placeOrder()
{
  if(cartItems.length===0){
    alert("Your cart is empty. Please add items to place an order.");
    return;
  }
    alert("Order placed successfully!");
    ClearCart();
}
  return (
    <div className='cart-container'> 
      <h1>Checkout Page</h1>
      <div className="Checkout-container">
        <div className="checkout-items">
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (   
            <ul>
              {cartItems.map(item => (

                <div className='checkout-item-details' key={item.id}>
                  <div className="checkout-item">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="checkout-item_details">
                    <h3>Name: {item.name}</h3>
                    <p>Price: ₹{item.price}</p>
                  </div>
                  <div className="checkout-item-controls">
                    <div className="quantity-controls">
                    <button 
                    className="quantity-btn"
                    onClick={()=>UpdateQuantity(item.id,item.quantity-1)}>-</button>
                    <span>{item.quantity}</span>
                    <button className="quantity-btn" onClick={()=>UpdateQuantity(item.id,item.quantity+1)}>+</button>  
                  </div>
                  <p>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button className="remove-btn" onClick={()=>removeFromCart(item.id)}>Remove</button>
                  </div>
                  </div>
              ))}
            </ul>
          )}
        </div>

        <div className="checkout-summary">
          <h2>Order Summary</h2>
          <p>Total: ₹{total.toFixed(2)}</p>
          <button onClick={placeOrder} className="checkout-button">Proceed to Payment</button>
        </div>
      </div>
    </div>
  )
}
export default Checkout
