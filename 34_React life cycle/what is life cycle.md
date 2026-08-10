What is component Lifecycle?

answer--->>> Every React component goes through 3 main phases:
* Mounting--> component appears on screen
* Updating--> state or props change -> re-render happens
* Unmounting--> component removed from UI




<!-- 
**** Mounting and updating:-

import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0)
  const [data, setData] = useState(0)

  useEffect(() => {
    console.log('Mounting.....')
  }, [])

  useEffect(() => {
    console.log('Data has updated.....')
  }, [data])

  useEffect(() => {
    console.log('Count has updated.....')
  }, [count])

  return (
    <>
      App component
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <br />
      <h1>{data}</h1>
      <button onClick={()=> setData(data - 1)}>Decrement</button>
    </>
  )
}

export default App
 -->