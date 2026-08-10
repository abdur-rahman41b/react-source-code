import React, { useState } from 'react'

function HandleMultiInput() {

  const [data, setData] = useState({
    name: '',
    email: '',
    date: '',
  })


  // functional update
  // function nameHandler(e) {
  //   setData(function (prev) {
  //     return {
  //       ...prev,
  //       name: e.target.value
  //     }
  //   })
  // }

  // function emailHandler(e) {
  //   setData({...data, email: e.target.value})
  // }

// OR 
  function inputHandler(e) {
    const {name, value} = e.target
    setData({ ...data, [name]: value }) // name as a variable
  }

  function clearHandler() {
    setData({
      name: '',
      email: '',
      date: '',
    })
  }

  return (
    <div className="bg-gray-600 mb-2">
      <h1 className="text-2xl text-amber-500">Handle Multi Input</h1>
      <input
        onChange={inputHandler}
        value={data.name}
        name='name'
        type="text"
        placeholder="Name..."
        className="border outline-none p-2 rounded"
      />
      <input
        onChange={inputHandler}
        value={data.email}
        name='email'
        type="text"
        placeholder="Email..."
        className="border outline-none p-2 rounded"
      />
      <input
        onChange={inputHandler}
        value={data.date}
        name='date'
        type="date"
        // placeholder="Number..."
        className="border outline-none p-2 rounded"
      />

      {/* clear btn */}
      <button
        onClick={clearHandler}
      >
        Clear
      </button>

      <p>{data.name}</p>
      <p>{data.email}</p>
    </div>
  )
}

export default HandleMultiInput
