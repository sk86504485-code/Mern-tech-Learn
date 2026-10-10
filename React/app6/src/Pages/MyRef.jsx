import React, { useRef } from 'react'

const MyRef = () => {
    let inputRef = useRef()
    const handleClick = ()=>{
        console.log("Clicked");
        console.log(inputRef.current);
        inputRef.current.style.background="gray"
        inputRef.current.style.color="red"
        inputRef.current.focus()
    }
  return (
    <>
        <input type="text" placeholder='Enter your name'  ref={inputRef}/> <br /> <br />

        <button onClick={handleClick}>Click</button>
    </>
  )
}

export default MyRef