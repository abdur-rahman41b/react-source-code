import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { addToProduct, increment } from './redux/action/productAction'
import Products from "./Products";


function App() {
  const dispatch = useDispatch()

  // const state = useSelector((state) => state)
  
  const handleAddToProduct = () => {
    dispatch(addToProduct({
      id: 1,
      name: 'samsung',
    }))
  }


  const handleIncrement = () => {
    dispatch(increment())

  }

  
  return (
    <>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <button onClick={handleAddToProduct}>Add Product</button>

      <button onClick={handleIncrement}>Count</button>

      <br /><br />

      <Products/>
    </>
  )
}

export default App
