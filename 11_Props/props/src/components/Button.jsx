import React from 'react'

function Button({ func }) {

  return (
    <button className='px-3 py-2 border bg-white font-bold text-lg rounded-md active:bg-black active:text-white transition-all ease-in' onClick={func}>
      Click
    </button>
  )
}

export default Button
