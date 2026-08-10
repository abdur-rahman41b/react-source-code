import React, { useRef } from 'react'

function UncontrolledComponent() {

  const inputRef = useRef()

  function handleSubmit() { 
    alert("Input value: " + inputRef.current.value) // inputRef.current points to the input element
  }

  return (
    <div className='mt-10 bg-indigo-900'>
      <h1 className='text-2xl text-amber-500'>Uncontrolled Component</h1>
      <p>Sometimes we don't bind the input to state --- we directly access it via ref.</p>

      <input ref={inputRef} type="text" placeholder='Type here...' className='border p-2 rounded outline-none' />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default UncontrolledComponent
