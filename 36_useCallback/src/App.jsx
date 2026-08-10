import { useCallback, useState } from 'react'
import './App.css'
import Alpha from './components/Alpha'

function App() {

  const [count, setCount] = useState(0)
  const [data, setData] = useState('abc')
  const [func, setFunc] = useState(() => {})

  console.log('parent rendering...')


  const memoizedHandleClick = useCallback(() => {
    console.log("button clicked...", count);
  }, []);

  return (
    <>
      app component
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <button onClick={memoizedHandleClick}>Click me</button>
      {/* <button onClick={()=> {setFunc(handleClick)}}>Click me</button> */}

      <Alpha data={memoizedHandleClick} />
    </>
  )
}

export default App
