import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'


function Users() {

  const users = useSelector(state => state.user.users)
  console.log(users)
  const dispatch = useDispatch()

  return (
    <div>
      User
    </div>
  )
}

export default Users
