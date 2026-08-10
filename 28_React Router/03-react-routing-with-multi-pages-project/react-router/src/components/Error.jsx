import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'

function Error() {

  const error = useRouteError()
  const navigate = useNavigate()
  return (
    <div>
      <h1 className='text-2xl text-red-500 text-center font-medium'>An error occurred.</h1>
      <p>{error.message}</p>
      <button className='btn btn-accent'
        onClick={() => navigate('/')}>
        Go to Home
      </button>
    </div>
  )
}

export default Error
