import React, { useEffect, useState } from 'react'

const App = () => {
  let [count ,setCount]=useState(0);
  const [data,setData]= useState([])
     const buttonClick = ()=>{
    setCount(count+ 1);

}
{/*
 const fatchData= async()=>{
   const res= await fetch('https://jsonplaceholder.typicode.com/users')
  const res = await fetch('http://localhost/PHPLearn/FandamentalPHP/database/studentdb.php')
   const data1= await res.json()
   setData(data1)
   console.log(data1)
 }
 useEffect(()=>{
  fatchData()
  console.log(data)
 }, [count]) 
 */}
 useEffect(async()=>{
  const res= await  fetch('http://localhost/PHPLearn/FandamentalPHP/database/sdb.php')
  const result= await res.json()
   setData(result)
   console.log(result)
 },[''])
  return (
    <>
      {/*<h1>count :- {count}</h1>
      <button onClick={buttonClick}>+</button>*/}
      {
        data.map(s=>(
        <div>
          <p>{s.name}</p>
        </div>

        ))
      }
    </>z
  )
}

export default App
