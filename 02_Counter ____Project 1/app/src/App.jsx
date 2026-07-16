import { useState } from 'react'
import './App.css'
import Button from './components/Button'

function App() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }
  function decrement() {
    setCount(count - 1)
  }
  function reset() {
    setCount(0)
  }

  return (
    <>
      <h1>Counter App</h1>
      <h2>Count : {count}</h2>

      <div className="btn-container">
        {/* <button onClick={increment}>➕ Increment</button>
        <button onClick={decrement}>➖ Decrement</button>
        <button onClick={reset}>🔄️ Reset</button> */}
        <Button text="➕ Increment" func={increment} />
        <Button text="➖ Decrement" func={decrement} />
        <Button text="🔄️ Reset" func={reset} />
      </div>
    </>
  )
}


export default App
