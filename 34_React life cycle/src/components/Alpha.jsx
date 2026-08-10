import React, { useEffect, useState } from 'react'

function Alpha() {

  const [count, setCount] = useState(0)

  // useEffect(() => {
  //   console.log('Mounting.....')
  // }, [count])

  useEffect(() => {
    console.log('Mounting.....')

    return () => {
      console.log('Unmounting.....')
    }
  }, [])

  return (
    <div>
      Alpha
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

export default Alpha
