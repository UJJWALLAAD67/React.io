import React, { useState } from 'react'

const UseState = () => {
  const [count, setCount] = useState(0);
  const increament = () => {
    setCount((prev) => prev + 1);
  }
  return (
    <div className='container mx-auto flex flex-col items-center justify-between py-8 gap-4 '>
      <p>{count}</p>
      <button onClick={increament} className='p-2 border rounded text-white bg-blue-500 '>Increase Count</button>
    </div>
  )
}

export default UseState
