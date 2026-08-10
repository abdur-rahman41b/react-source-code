import React from 'react'

function Alpha({user='props'}) {
  return (
    <div>
      <h1>Alpha Component</h1>
      <p className='text-blue-300'>{user}</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    </div>
  )
}

export default Alpha
