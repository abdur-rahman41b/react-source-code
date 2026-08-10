import React from 'react'
import useMyStore from '../store'

function Navbar() {

  // choose subscription of state carefully
  // const { count, name, increment , capitalizeName} = useMyStore()
  const count = useMyStore((state) => state.count)
  const name = useMyStore((state) => state.name)
  const increment = useMyStore((state) => state.increment)
  const capitalizeName = useMyStore((state) => state.capitalizeName)

  return (
    <div className='bg-green-700 p-5'>
      <h2 className='text-2xl font-bold'>Navbar</h2>
      <p>{name}</p>
      <p>{count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={capitalizeName}>Capitalize name</button>
    </div>
  )
}

export default Navbar
