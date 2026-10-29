import React, { useEffect, useState } from 'react'
import DesboardLayout from './../Components/DesboardLayout';
import { Table } from 'react-bootstrap';
import axios from 'axios';


const Product = () => {
  const [products, setProducts]=useState([])
  const [search ,setSearch]=useState('')
  const fetchProduct= async()=>{
    try{
      const res= await axios.get("/data/product.json")
     setProducts(res.data)
     console.log(res.data)
    }catch(error){
      console.log(error)
    }
  }
  useEffect(()=>{
    fetchProduct()
  },[])
   const filterProduct= products.filter((products)=>
    products.title?.toLowerCase().includes(search.toLocaleLowerCase()) ||
    products.price?.toString().includes(search)||
    products.category?.toLowerCase().includes(search.toLocaleLowerCase())
  )


  
  return (
    <>
        <DesboardLayout>
             <div className="order-header m-2">
             <h4>All Products</h4>
             <div className="order-search">
             <input type='search' placeholder="Search"  onChange={(e)=> setSearch(e.target.value)} value={search} />
             {/*<button>Search</button>*/}
             </div>
           </div>

           <Table bordered StrictMode className='mt-5' style={{textAlign:"center"}}>
            <thead>
             <tr>
              <th>Sr no. </th>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Catagory</th>
              <th>Action</th>
             </tr>
            </thead>
            <tbody>
              {
                filterProduct.map((data ,i)=>(
                  <tr key={i}>
                    <td>{i+1}</td>
                    <td><img src={data.image} alt={data.name} style={{width:"70px", height:"70px"}} /></td>
                    <td>{data.name}</td>
                    <td>₹ {data.price}</td>
                    <td>{data.category}</td>
                    
                    <td>
                      <button  className='btn btn-primary'>View</button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
           </Table>
        </DesboardLayout>
      
    </>
  )
}

export default Product
