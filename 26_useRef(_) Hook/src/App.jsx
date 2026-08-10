
import { useRef } from 'react'
import './App.css'
import UseRefForDomChange from './components/UseRefForDomChange'
import Understanding from "./components/Understanding";
// useRef doesn't re-render the component
function App() {

  const inputRef = useRef()  // useRef returns an object // inputRef.current // it is use to access the DOM // to access any DOM element we need to set ref={variableName ThatContains useRef() as value}

  const handleFocus = () => { 
    inputRef.current.focus()
  }

  return (
    <>
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter your name..."
        className="border rounded p-2"
      />
      <button onClick={handleFocus}>Click</button>

      <br />
      <br />
      <br />
      <br />
      <br />
      <br />

      <UseRefForDomChange />

      <br />
      <br />
      <br />
      <br />
      <br />
      <br />

      <Understanding />
    </>
  );
}

export default App
