import React from 'react'

const MyChild = ({handleClick}) => {
    console.log("Child rendered");
    
  return (
    <button onClick={handleClick}>Click</button>
  )
}

export default React.memo(MyChild)