import React, { useMemo, useState } from 'react'

const MyMemo = () => {
  const [count, setCount] = useState(0)
  const [number, setNumber] = useState(10)

  const cal = useMemo(() => {
    console.log("Running Function");
    let result = 0
    for (let i = 0; i <= 10000000; i++) {
      result += number
    }
    return result
  },[])
  return (
    <>
  <h1>Count:- {count}</h1>
  <br /> <br />
    <h1>Number: {cal}</h1>
      <br /><br />
      <button onClick={() => setCount(count + 1)}>+</button>

    </>
  )
}

export default MyMemo