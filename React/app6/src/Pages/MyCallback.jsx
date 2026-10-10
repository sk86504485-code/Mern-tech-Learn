import React, { useCallback, useState } from 'react'
import MyChild from './MyChild';

const MyCallback = () => {
    const [count,setCount] = useState(0)
    const handleClick = useCallback(()=>{
        console.log("Child Click");
        
    },[])
  return (
    <>
    
    <h1>Count:- {count}</h1> <br /> <br />
    <button onClick={()=>setCount(count+1)}>Increment</button> <br /> <br />
    <MyChild handleClick = {handleClick}/>
    
    </>
  )
}

export default MyCallback