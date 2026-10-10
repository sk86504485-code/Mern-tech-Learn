import React, { useEffect, useState } from 'react'

const Home = () => {
    const [product,setProduct] = useState([])
    const fetchProduct = async()=>{
        try {
            const res = await fetch('https://fakestoreapi.com/products/');
            const data = await res.json()
            setProduct(data)
            console.log(data);
            
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(()=>{
        fetchProduct()
    },[])
  return (
    <>
        <h1>This is HOME page</h1>
    
        <table border='1' cellPadding='0' cellSpacing='0' width="300px">
            <tr>
                <th>ID</th>
                <th>Category</th>
            </tr>
            <tbody>
                {
                    product.map((item)=>(
                        <tr>
                            <td>{item.id}</td>
                            <td>{item.category}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </>
  )
}

export default Home