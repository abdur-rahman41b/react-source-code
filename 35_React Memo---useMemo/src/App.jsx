import { useEffect, useState } from 'react'
import './App.css'
import Alpha from './components/Alpha'
import UseMemo from './components/UseMemo'

function App() {

  // const [count, setCount] = useState(0)
  // const [name, setName] = useState('')
  // const [obj, setObj] = useState({
  //   name: "Zisan",
  // });

  // useEffect(() => {
  //   console.log('parent rendering...')
  // })

  return (
    <>
      {/* <Alpha data={obj} />
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2"
        placeholder="Enter name"
      />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button> */}

 

      {/* useMemo() */}
      <UseMemo />
    </>
  );
}

export default App
