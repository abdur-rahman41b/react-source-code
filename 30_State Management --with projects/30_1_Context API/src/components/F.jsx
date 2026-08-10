import React from 'react'
import { useMyContext } from '../MyContext'

function F() {
  const { count, setCount } = useMyContext()

  return (
    <div className='bg-blue-500 p-8'>
      F
      <p className='text-2xl font-bold'>{count}</p>
      <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  )
}

export default F
