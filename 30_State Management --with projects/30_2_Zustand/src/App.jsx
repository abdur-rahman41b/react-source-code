import './App.css'
import Navbar from './components/Navbar'
import useMyStore from './store'

function App() {

  const state = useMyStore()
  console.log(state)
  return (
    <div className='bg-red-700 p-10'>
      <h2 className='text-2xl font-bold'>App</h2>

      <h1>Zustand</h1>
      <p>1. Create Store</p>
      <p>2. Use Store</p>

      <Navbar />
    </div>
  )
}

export default App



{/* 

  1. create --> use
  2. to set use --> set(), and to get use --> get()
  3. subscription is directly dependent to re-render
  4. don't take the subscription of full store in a single de-structure (it causes re-rendering issue, means performance down)
  5. persist middleware --> to save data in local storage
  6. devtools middleware --> visual representation of state and actions
  7. use an arrow function for the store
   
   
*/}