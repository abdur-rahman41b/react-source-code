import { useState } from 'react'
import './App.css'

function Square() {
  return (
    <div className="square"></div>
  )
}

function Card({ title }) { 
  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }

  return (
    <div className="card">
      <h2>{title}</h2>
      <h3>{count}</h3>
      <button onClick={increment}>Increment</button>
      <p>Card component</p>
    </div>
  )
}

function App() {

  return (
    <>
      <h1>Components</h1>
      <p>A component is a reusable piece of UI.</p>
      <p>Building blocks of every React app.</p>
      <p>Can be combined to form complex interfaces.</p>

      <br />
      <br />

      <h2>Component v/s Function</h2>
      <p>- A component is a function that returns JSX to describe UI.</p>
      <p>- A function is a block of code that performs a specific task and returns a value.</p>
      <p>@ function returns primitive values and non primitive values</p>
      <p>@ Component Must returns JSX (react elements) or null, JSX is a syntax extension to JavaScript that allows us to write HTML in a JavaScript file.</p>
      <p># Component takes props</p>
      <p># function takes parameters/argument</p>
      <p>$ Component must be PascalCase</p>
      <p>$ function can be lowercase or uppercase or camelCase</p>

      <br />
      <br />

      <Square />
      <Square />

      <br />
      <br />

      <h2>Types of Components</h2>
      <p>1. Functional Components (Preferred, modern way)</p>
      <p>2. Class Components (Older, still important historically)</p>

      <br />
      <br />

      <h2>2. Class Components</h2>
      <p>Classes that extend React.Component</p>
      <p>Need 'this' keyword to access props like- this.props.age</p>

      <br />
      <br />

      <h2>1. Functional Components</h2>
      <p>Functions that return JSX</p>
      <p>No need for 'this' keyword, it is simpler & cleaner</p>
      <p>With Hooks, functional components replaced most class components</p>
      <p>- red Square() is a functional component</p>
      <Square />

      <br />
      <br />

      <h2>i. Props</h2>
      <p>Pass data from parent to child</p>

      <br />
      <br />

      <h2>ii. State</h2>
      <p>Local state in a component</p>
      <p>Local state is not shared between components</p>
      <p>State is immutable</p>
      
      <div className="grid">
        {/* props are passed from parent to child */}
        {/* we are passing props in App to Card component */}
        {/* props are read-only, can't be changed */}

        {/* App is the parent of Card */}
        <Card title="Card 1" />
        <Card title="Card 2" />
        <Card title="Card 3" />
        <Card title="Card 4" />
        <Card title="Card 5" />
        <Card title="Card 6" />
      </div>
    </>
  )
}

export default App
