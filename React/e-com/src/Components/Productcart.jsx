import React from 'react'
import './CSS/Productcart.css'
import { FaRegHeart } from "react-icons/fa6";

const Productcart = ({product}) => {
    console.log(product)
  return (
    <>
      <div className="product-outer">
       <div className="image-outer">
        <img src={product.image} alt="" />
        <button><FaRegHeart/></button>
       </div>
       <h4><p>{product.title}</p> <b><sup>$</sup>{product.price}</b></h4>
       <p>{product.des}</p>
       <button>Add to Cart</button>
      </div>
    </>
  )
}

export default Productcart
