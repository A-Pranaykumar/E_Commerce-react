import React from 'react'
import { Link } from 'react-router-dom';
const ProductCard = ({product}) => {
  return (
          <div className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-card-content">
                <h3 className='product-name'>{product.name}</h3>
                <p className='product-price'>₹{product.price}</p>
                <div className='product-card-action'>
                  <Link to={`/Products/${product.id}`}>View Details</Link>
                  <button className='add-to-cart-btn'>Add to Cart</button>
                </div>
              </div>
            </div>
  )
}

export default ProductCard
