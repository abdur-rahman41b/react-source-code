import { useState } from 'react'
import './App.css'
import Alpha from './components/Alpha'
import Beta from './components/Beta'
import { useCounter } from './customHook/useCounter'
import withBorder from './hoc/withBorder'
import withCardLook from './hoc/withCardLook'
import useCardLook from './customHook/useCardLook'

function App() {

  // HOC - Higher Order Component
  const AlphaWithCardLook = withCardLook(Alpha)
  const BetaWithCardLook = withCardLook(Beta)

  const AlphaWithBorder = withBorder(Alpha)
  const BetaWithBorder = withBorder(Beta)



  const [inputValue, setInputValue] = useState('')
  // Custom Hook
  const { count, increment, decrement, setByValue } = useCounter(0)

  const AlphaWithCardLookCustomHook = useCardLook(Alpha)

  return (
    <>
      {/* Custom Hook - useCounter() */}
      <h1>{ count }</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>

      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        type="text" placeholder='enter value..' className='border p-2' />
      <button onClick={() => {
        setByValue(Number(inputValue))
        setInputValue('')
      }}>Set By Value</button>

      <AlphaWithCardLookCustomHook user='Jon as props' />
      

      <br /><br /><br />
      



      {/* HOC - Higher Order Component */}
      <AlphaWithCardLook user='Jon as props' />
      <br /><br />
      <BetaWithCardLook />

      <br /><br />

      <AlphaWithBorder />
      <br /><br />
      <BetaWithBorder />

    </>
  )
}

export default App
