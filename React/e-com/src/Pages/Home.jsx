import React from 'react'
import './CSS/Home.css'
import Productcart from './../Components/Productcart';

const Home = () => {
  const product=[
   {
     id:1,
    title:"AirPods Max",
    price:"100.00",
    des:"Lorem ipsum dolor sit amet.",
    image:"headphone.webp"
   },
   {
     id:2,
    title:"AirPods Max",
    price:"100.00",
    des:"Lorem ipsum dolor sit amet.",
    image:"headphone.webp"
   },
   {
     id:3,
    title:"AirPods Max",
    price:"100.00",
    des:"Lorem ipsum dolor sit amet.",
    image:"headphone.webp"
   },
   {
     id:4,
    title:"AirPods Max",
    price:"100.00",
    des:"Lorem ipsum dolor sit amet.",
    image:"headphone.webp"
   },
   {
     id:5,
    title:"AirPods Max",
    price:"100.00",
    des:"Lorem ipsum dolor sit amet.",
    image:"headphone.webp"
   },
   {
     id:6,
    title:"AirPods Max",
    price:"100.00",
    des:"Lorem ipsum dolor sit amet.",
    image:"headphone.webp"
   },
   {
     id:7,
    title:"AirPods Max",
    price:"100.00",
    des:"Lorem ipsum dolor sit amet.",
    image:"headphone.webp"
   },
   {
     id:8,
    title:"AirPods Max",
    price:"100.00",
    des:"Lorem ipsum dolor sit amet.",
    image:"headphone.webp"
   },
    
  ]
  return (
    <>
    {/* hero start*/}
      <div className="hero-container">
        <img src="./slider-img.avif" alt="hero image"  className='hero-section-image'/>
        <p>Grap upto 50% off on Selected Bags </p><br />
        <button>Buy now</button>
      </div>



    {/* hero End*/}
    {/*Products - start */}
     <div className="products-container">
      <h1 className='product-title'>Headphones for you</h1>
   <div className="products-outer">
     {
      product.map((product)=>(
        
        <Productcart key={product.id} product={product}/>
      ))
    }
   </div>
     </div>

    {/*Products - end */}
    </>
  )
}

export default Home
