import { useEffect,useState} from 'react'
import{useParams,useNavigate } from 'react-router-dom';
import { getProductById } from '../data/Products';

const Product_Details = () => {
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
    if(!product)    {
        return <div>Loading...</div>
    }
    return (
    <div>
      <div className="prod-details-container">
        <div className="prod-image">
            <img src={product.image} alt={product.name} />
        </div>
        <div className="prod-info">
            <h2>{product.name}</h2>     
            <p>{product.description}</p>
            <p className='prod-price'>₹{product.price}</p>
            <button className='add-to-cart-btn'>Add to Cart</button>
        </div>

      </div>

    </div>
  )
}
export default Product_Details
