
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
const ProductCard = ({product}) => {

  const {addToCart,cartItems}=useCart();
  const productInCart=cartItems.find(item=>item.id===product.id); 
  return (
          <div className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-card-content">
                <h3 className='product-name'>{product.name}</h3>
                <p className='product-price'>₹{product.price}</p>
                <div className='product-card-action'>
                  <Link to={`/Products/${product.id}`} className='View-Details'>View Details</Link>
                  <button className='add-to-cart-btn' onClick={() => addToCart(product) }>Add to Cart{productInCart ? ` (${productInCart.quantity})` : ''}</button>
                </div>
              </div>
            </div>
  )
}

export default ProductCard
