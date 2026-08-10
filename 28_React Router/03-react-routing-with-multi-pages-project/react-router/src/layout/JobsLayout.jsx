import React from 'react'
import { Outlet } from 'react-router-dom'

function JobsLayout() {
  return (
    <div>
      <h1 className='page-title'>Jobs Openings</h1>
      <p>List of current jobs opening in our company :-</p>
      <br />
      <Outlet /> {/* render the child route component here */ }
    </div>
  )
}

export default JobsLayout
