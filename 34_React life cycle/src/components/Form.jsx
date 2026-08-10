import React, { useEffect, useState } from 'react'

function Form() {

  const [name, setName] = useState(localStorage.getItem('name') || '')
  console.log(name)

  useEffect(() => {
    // return function is for cleanup
    return () => {
      localStorage.clear();
    }
  }, [])

  return (
    <div>
      <input value={name} onChange={(e) => {
        setName(e.target.value);
        localStorage.setItem('name', e.target.value)
      }} type="text" placeholder="Enter name" />
    </div>
  )
}

export default Form
