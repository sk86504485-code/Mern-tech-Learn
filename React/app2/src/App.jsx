import React, { useEffect, useState } from 'react'

const App = () => {
  let [count ,setCount]=useState(0);
  const [data,setData]= useState([])
     const buttonClick = ()=>{
    setCount(count+ 1);
    console.log(count)

}
 const fatchData= async()=>{
   const res= await fetch('https://jsonplaceholder.typicode.com/users')
   const data1= await res.json()
   setData(data1)
   console.log(data1)
 }
 useEffect(()=>{
  fatchData()
 }, [count])
  return (
    <>
      <h1>count :- {count}</h1>
      <button onClick={buttonClick}>+</button>
    </>
  )
}

export default App
