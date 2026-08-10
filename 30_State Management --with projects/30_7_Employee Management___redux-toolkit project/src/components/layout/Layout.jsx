import React from 'react'

function Layout({children}) {
  return (
    <div className='max-w-280 w-full m-auto'>
      {children}
    </div>
  )
}

export default Layout
