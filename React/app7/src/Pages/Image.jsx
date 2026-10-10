import React, { useEffect, useState } from 'react'

const Image = () => {
    const [Image ,setImage]=useState([])
    const fatchImage= async()=>{
        try{
            const res=await fetch("http://jsonplaceholder.typicode.com/albums")
             const ImageData= await res.json()
             console.log(ImageData)
             setImage(ImageData)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        fatchImage();
        
    },[])
  return (
    <>
    <h1>Image</h1>
     {
        Image.map((A)=>(
            <div key={A.id}>
                <h1>{A.id} id</h1>
                <h3>{A.userId} useId</h3>
                <p>{A.title} </p>
            </div>
        ))
     }
    </>
  )
}

export default Image
