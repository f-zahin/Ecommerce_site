import React, { useState } from 'react'
import '../componentStyles/Product.css';
import { Link } from 'react-router-dom';
import Rating from './Rating';
const Product = ({product}) => {

const [rating,setRating]=useState(0);
const handleChangeRating=(newRating)=>{
    setRating(newRating);
    console.log(`Rating changed to ${newRating}`)
}

  return (
    <>
    <Link to={`/product/${product._id}`} className='product_id'>
    <div className="product-card">
      <img src={product.image[0].url} alt={product.name} className='product-image-card'/>
      <div className="product-detials">
        <h3 className="product-title">{product.name}</h3>
        <p className="home-price"><strong>{product.price}</strong></p>
        <div className="rating-container">
            <Rating 
            value={product.rating}
            onRatingChange={handleChangeRating}
            disabled={false}
            />
        </div>
        <span className="productCardSpan">
            ({product.numberOfReviews} {product.numberOfReviews<=1?"Review":"Reviews"})
        </span>
        <button className="add-to-cart">View Detials</button>
      </div>
    </div>
    </Link>
    
    </>
  )
}

export default Product
