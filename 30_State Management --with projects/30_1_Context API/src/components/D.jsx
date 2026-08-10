import React from 'react'
import { useMyContext } from '../MyContext';

function D() {
  const { count } = useMyContext()

  return (
    <div className="bg-green-900 p-8">
      D
      <p className='text-2xl font-bold'>{count}</p>
    </div>
  )
}

export default D
