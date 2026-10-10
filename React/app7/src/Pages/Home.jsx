import React, { useEffect, useState } from 'react'

const Home = () => {
    const [product,setProduct]=useState([])
     const fatchproduct= async()=>{
        try{
            const res= await fetch("https://fakestoreapi.com/products")
             const productData=await res.json()
             console.log(productData)
             setProduct(productData)
        } catch(error){
            console.log(error)

        }


     }
     useEffect(()=>{
        fatchproduct();

     },[])
  return (
    <>
    <h1>Home</h1>
    <table>
      <tr>
         <th>ID</th>
         <th>Price</th>
         <th>Title</th>
         <th>Discription</th>
         <th>Image</th>
         <th>Category</th>
         <th>Ratting</th>
         <th>Count</th>
      </tr>
      <tbody>
         {
            product.map((p)=>(
               <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.price}</td>
                  <td>{p.title}</td>
                  <td>{p.description}</td>
                  <td><img src={p.image} alt={p.title} /></td>
                  <td>{p.category}</td>
                  <td>{p.rating.rate}</td>
                  <td>{p.rating.count}</td>
               </tr>
            ))
         }
      </tbody>

    </table>
  
      
    </>
  )
}

export default Home
