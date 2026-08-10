import React, { memo, useEffect } from 'react'

function Alpha({ data }) {

  useEffect(() => { 
    // console.log({name: 'alpha'})
    console.log('child rendering...')
  })
  return (
    <div>
      Alpha
      <h1> {data.name}</h1>
    </div>
  )
}

// you don't need to mention the parameters and return, it will automatically check
const EnhancedAlpha = memo(Alpha, (preProp, nextProp) => {
  return preProp.data === nextProp.data
  // return true
}) 

export default EnhancedAlpha
