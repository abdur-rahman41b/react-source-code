import { useState } from 'react'
import './App.css'
import Qus from './components/Qus'
import Result from './components/Result'
import Timer from './components/Timer'

function App() {

  const [leftTime, setLeftTime] = useState(10)
  
  const [score, setScore] = useState(0);
  const [isOver, setIsOver] = useState(false)

  return (
    <>
      {isOver ? (
        <Result score={score} />
      ) : (
          <>
            <Timer setIsOver={setIsOver} setLeftTime={setLeftTime} leftTime={leftTime} />
            <Qus setIsOver={setIsOver} setScore={setScore} setLeftTime={setLeftTime} />
          </>
      )}
    </>
  )
}

export default App
