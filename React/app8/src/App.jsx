import React, { useEffect, useState } from "react";

import axios from 'axios';
import "./App.css"

 const App = () => {
    const [ product, setProduct]=useState([]);
    const fatchData= async()=>{
        const res =await axios.get('https://fakestoreapi.com/products')
        console.log(res);
        setProduct(res.data)
    }

    useEffect(()=>{
        fatchData();
    },[])
    return(
        <>
        <div className="cart-conteaner">
            {
          product.map((data)=>(
        <div className="cart" key={data.id}>
            <img src={data.image} alt={data.title} />
            <div className="cart-body">
                <h3>{data.title}</h3>
                
               <h4>${data.price}</h4>
               <button>buy now</button>
            </div>
            
        </div>
          ))
 }</div>er
        </>
    )
}
export default App;