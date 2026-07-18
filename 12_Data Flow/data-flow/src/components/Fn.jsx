import React, { useState } from 'react'

function Fn(props) {

  const [funcData, setData] = useState('child data')
  
  function kabutor() {
    props.func(funcData)
  }

  return (
    <>
      <h1 onClick={kabutor} className='bg-red-500'>Function Component</h1>
    </>
  )
}

export default Fn
