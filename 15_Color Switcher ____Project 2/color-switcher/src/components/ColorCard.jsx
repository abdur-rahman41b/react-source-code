import React from 'react'

function ColorCard({color}) {
  return (
    <div style={{
      backgroundColor: color
      
    }} className='size-[250px] border rounded-xl mx-auto mt-5 content-center'>
      {color.toUpperCase()}
    </div>
  )
}

export default ColorCard
