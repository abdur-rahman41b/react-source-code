import React, { memo } from 'react'

function Alpha({data}) {



  console.log('child rendering')
  return (
    <div className='border p-5'>
      <h1>Child</h1>
      {/* <p>{data}</p> */}
    </div>
  )
}

// prevents unnecessary re-renders of child component when parent component re-renders
const EnhancedAlpha = memo(Alpha)

export default EnhancedAlpha
