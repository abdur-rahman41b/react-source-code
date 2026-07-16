import { useState } from 'react'
import './App.css'
import Navbar from './Navbar.jsx'

// function Component2() {
//   return (
//     <div>
//       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzkqJagInXu6ICYO1qLVCh5ZZeelp-mRwh0g&s" alt="" />
//     </div>
//   )
// }

// function Component() {
//   return (
//     <div>
//       <h3>Introduction To React</h3>
//       <p>React is a library that is used to build user interfaces and UI components</p>

//       <Component2 />
//     </div>
//   )
// }

function App() {

  //  variable  setCount       value
  const [count, func] = useState(0) // fn is a function the make the value change

  function increment() {
    func(count + 1)
  }

  return (
    <div>
      {/* <Navbar title="React" link="google.com" />
      <Navbar title="Component" link="facebook.com"/>
      <Navbar/> */}
{/*       
      <button onClick={increment}>Increment</button>
      <h3>{count}</h3> */}

      <Navbar data={count} />
    </div>
  )
}

export default App // module
