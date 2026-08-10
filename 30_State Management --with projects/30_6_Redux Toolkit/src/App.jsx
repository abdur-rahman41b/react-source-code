import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import Counter from './components/Counter'
import { changeName } from './store/features/counterSlice'
import Users from './components/Users'
import { useEffect } from 'react'
import { fetchUser } from './store/features/user/userSlice'

function App() {

  // const state = useSelector(state => state.counter)
  // console.log(state)

  const dispatch = useDispatch()
  
  useEffect(() => { 
    dispatch(fetchUser())
  }, [])

  return (
    <>
      <Counter />
 
      <input type="text" onChange={(e) => dispatch(changeName(e.target.value))} className='border'/>

      <br />

      <Users />

    </>
  )
}

export default App
