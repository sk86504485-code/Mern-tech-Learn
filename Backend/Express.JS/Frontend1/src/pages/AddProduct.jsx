import axios from 'axios'
import React, { useState } from 'react'

const AddProduct = () => {
 const [ data, setData]=useState({
    name:"",
    description:"",
    price:"",
    brand:"",
    stock:"",
    rating:"",
    isAvailable:""
 })
 const handleChnage=(e)=>{
    setData({...data, [e.target.name]:e.target.value})
 }
    const handleSubmit=async()=>{
      console.log(data)
      const res= await axios.post('http://localhost:4000/api/product/createproduct',data)
      console.log(res)
    }
  return (
    <>
     <h1>Add product</h1>
     <input type="text" placeholder='Product name' value={data.name}  name='name'onChange={handleChnage}/><br /><br /><br />
     <input type="text" placeholder='Description' value={data.description}  name='description'onChange={handleChnage}/><br /><br /><br />
     <input type="number" placeholder='Price ' value={data.price}  name='price'onChange={handleChnage}/><br /><br /><br />
     <input type="text" placeholder='Brand' value={data.brand}  name='brand'onChange={handleChnage}/><br /><br /><br />
     <input type="number" placeholder='Stock' value={data.stock}  name='stock'onChange={handleChnage}/><br /><br /><br />
     <input type="number" placeholder='Ratting' value={data.rating}  name='rating'onChange={handleChnage}/><br /><br /><br />
    
     <button onClick={handleSubmit}>Add Product</button>
      
    </>
  )
}

export default AddProduct
