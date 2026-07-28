import React, { use } from 'react'

function UserCard({user}) {
  return (
    <div className='h-60 w-55 bg-green-800 mb-2 flex flex-col items-center justify-center rounded'>
      <div className='size-20 bg-amber-300 rounded-full'></div>
      <h1 className='text-3xl mt-5'>{user.name}</h1>
      <p>{user.age}</p>
      <p>{user.id}</p>
    </div>
  )
}

export default UserCard
