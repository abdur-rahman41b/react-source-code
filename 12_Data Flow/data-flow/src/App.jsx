import './App.css'
import { useState } from 'react'
import Fn from './components/Fn'

function App() {

  const [data, setData] = useState('parent data')

  function changeData(data) {
    setData(data)
  }

  console.log(data)


  return (
    <>
      <h1>Data Flow 'parent' to "child"</h1>
      <br />
      <h2>
        React follows one-way data flow (top to bottom) or (parent to child)
      </h2>

      <Fn data={data} func={changeData} />

    </>
  )
}

export default App
