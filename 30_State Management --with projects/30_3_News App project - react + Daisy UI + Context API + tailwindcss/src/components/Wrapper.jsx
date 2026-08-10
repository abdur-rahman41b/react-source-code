import React from 'react'

function Wrapper({children}) {
  return (
    <div className="max-w-280 mx-auto px-2">
      {children}
    </div>
  )
}

export default Wrapper
