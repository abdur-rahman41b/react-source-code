import './App.css'

function App() {
  let arr = ['Iron Man', 'Captain America', 'Hulk', 'Thor']

  return (
    <>
      <section className='page page1'>
        <h1>JSX</h1>
        <h3>JSX is a syntax extension for JavaScript used in React</h3>
        <p>It lets you write HTML -like code inside JavaScript</p>
        <br />
        <ul>
          <p>--&gt; HTML inside JavaScript</p>
          <p>--&gt; JavaScript inside HTML</p>
          <p>--&gt; React looks like HTML, but behaves like JavaScript</p>
          <p>--&gt; JSX is not HTML - it's syntactic sugar over React.createElement()</p>
        </ul>
      </section>

      <section className='page page2'>
        <h2>What can be embedded in JSX </h2>
        <h3>Valid Expressions:-</h3>
        <p>** Variables</p>
        <p>** Function calls</p>
        <p>** Ternary expressions --&gt; [condition ? truthy : falsy]</p>
        <p>** Mathematical operations</p>
        <p>** Array map() -- because map() is a function</p>
      </section>

      <section className='page page3'>
        <h2>What can't be embedded in JSX</h2>
        <h3>Invalid Expressions:-</h3>
        <p>** Assignments</p>
        <p>** Conditional statements</p>
        <p>** Loops</p>
        <p>** Labels</p>
        <p>** Switch statements</p>
      </section>

      <section className='page page4'>
        <h1>How to style JSX</h1>
        <h3>style is an object in JSX</h3>

        <br />

        <h3 style={{
          backgroundColor: 'skyblue',
          color: 'green',

          "text-align": 'left',
          "font-size": '25px'
        }}>Hello Style</h3>
      </section>

      <section className='page page5'>
        <h1>JSX Array map()</h1>
        <p>{arr}</p>
        <div>
          {arr.map((item, idx) => {
            return <h2 key={idx}>{item}</h2>
          })}
        </div>
      </section>
    </>
  )
}

export default App
