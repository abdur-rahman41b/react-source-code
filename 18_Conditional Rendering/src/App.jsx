import { useState } from 'react'
import './App.css'

function App() {
  const isLogin = true;

  // ✅Ternary operator
  // {
  //   isLogin
  //     ?
  //     <h1>Welcome</h1>
  //     :
  //     <h1>Please Login</h1>
  // }

  // ☑️short circuiting
  // return isLogin && <h1>Welcome</h1> // if isLogin is true, render <h1>Welcome</h1>

  // ✅conditional rendering with with CSS
  // const color = 'blue'

  // const content = <h1>Variable</h1>

  // return (
  //   <div className={color === 'red' ? 'bg-red-400' : 'bg-blue-500'}>{content}</div>
  // )

  // ✅toggle with state and ternary and button
  const [toggle, setToggle] = useState(false);

  // return (
  //   <>
  //     {toggle ? (
  //       <h1>Toggled</h1>
  //     ) : (
  //       <h1>Not Toggled</h1>
  //     )}

  //     <button onClick={() => {
  //       setToggle(!toggle)
  //     }}>Click</button>
  //   </>
  // )

  //  ✅returning null
  // if (!toggle) return null; // returning Null means "render nothing" // useful for modal or popup components
  // return <div>not null</div>;

  // ✅ switch condition
  // const option = 'a'

  // switch (option) {
  //   case 'a:
  //     return <h1>A</h1>
  //   case 'b':
  //     return <h1>B</h1>
  //   default:
  //     return <h1>Default</h1>
  // }

  // ✅ mapping using object
  // const statusOption = 'loading'

  // const status = {
  //   loading: <h1>Loading...🔃</h1>,
  //   success: <h1>Success✔️</h1>,
  //   error: <h1>Error...❌</h1>,
  // }

  // return ( 
  //    status[statusOption] 
  // )
}

export default App
