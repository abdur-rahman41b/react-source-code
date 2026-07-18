import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [decrement, setDecrement] = useState(0)

  useEffect(() => {
    alert('Hello, I am inside useEffect() hook')
  }, [count]) // dependency array is important - because we want to run useEffect() only once- if we don't add dependency array, useEffect() will run every time any state changes // useEffect() will run only when count changes

  return (
    <>
      <h1>Hooks in React</h1>

      <h2>{count}</h2>
      <button onClick={() => {
        setCount(count + 1)
      }}>Increment</button>

      <h2>{decrement}</h2>
      <button onClick={() => {
        setDecrement(decrement - 1)
      }}>Increment</button>
    </>
  )
}

export default App
