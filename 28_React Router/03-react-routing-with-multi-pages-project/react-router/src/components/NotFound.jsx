import React from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate();
  return (
    <div>
      <h1 className='page-title'>404 | Page Not Found</h1>
      <p className='text-center'>The page you are looking for does not exist.</p>
      <br />
      <button onClick={() => navigate('/')} className='btn btn-error'>Back to Home</button>
    </div>
  )
}

export default NotFound
