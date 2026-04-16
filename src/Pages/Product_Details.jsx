import { useEffect,useState} from 'react'
import{useParams,useNavigate } from 'react-router-dom';
import { getProductById } from '../data/Products';
 import { useCart } from '../context/CartContext';

const Product_Details = () => {
    const {addToCart,cartItems}=useCart();
  
    const {id} = useParams();
    const navigate = useNavigate();
    const [product,setProduct] = useState(null);
    
    useEffect(()=>{
        const foundProduct=getProductById(id);
        console.log(foundProduct);

        if(!foundProduct)
        {
            navigate('/');
            return;
        }
        setProduct(foundProduct);

    },[id,navigate]);

    if(!product)    
    {
        return <div>Loading...</div>
    }
    const productInCart=cartItems.find(item=>item.id===product.id); 
    return (
    <div>
                <Navbar />
      <div className="prod-details-container">
        <div className="prod-image">
            <img src={product.image} alt={product.name} />
        </div>
        <div className="prod-info">
            <h2>{product.name}</h2>     
            <p>{product.description}</p>
            <p className='prod-price'>₹{product.price}</p>
            <button className='add-to-cart-btn' onClick={() => addToCart(product) }>Add to Cart{productInCart ? ` (${productInCart.quantity})` : ''}</button>
        </div>

      </div>

    </div>
  )
}
export default Product_Details
