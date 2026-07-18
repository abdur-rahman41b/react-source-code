import { useState } from 'react'
import questions from '../components/questions.json'

function Qus({ setIsOver, setScore, setLeftTime }) {
  const [currentIdx, setIdx] = useState(0)


  const handleOptionClick = (selectedOpt) => {
    if (selectedOpt === questions[currentIdx].answer) {
      setScore(prev => prev + 1)
    }

    if (currentIdx < questions.length - 1) {
      setIdx(prev => prev + 1)

      setLeftTime(10) // reset timer for each question

    } else {
      setIsOver(true)
    }
  }

  return (
    <>
      <h2 className='my-5 text-2xl'>{questions[currentIdx].question}</h2>

      <div className="flex flex-col gap-3">
        {
          questions[currentIdx].options.map((opt, idx) => {
            return (
              <button key={opt} onClick={() => { handleOptionClick(opt) }}>
              {opt}
              </button>
            )
          })
        }
      </div>
    </>
  )
}

export default Qus
