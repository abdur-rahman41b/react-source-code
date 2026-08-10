import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeByValue, decrement, increment } from '../store/features/counterSlice'

function Counter() {

  const [value, setValue] = useState(0)

  const dispatch = useDispatch()
  const storeValue = useSelector(state => state.counter.value)

  const handleIncrement = () => {
    dispatch(increment())
  }
  const handleDecrement = () => {
    dispatch(decrement())
  }
  const handleInputChange = () => { 
    dispatch(changeByValue(value))
  }

  return (
    <div>
      <h2>Counter: {storeValue}</h2>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <input type="number" onChange={(e) => setValue(e.target.value)} className='border rounded' />
      <button onClick={handleInputChange}>Change by value</button>
    </div>
  )
}

export default Counter
