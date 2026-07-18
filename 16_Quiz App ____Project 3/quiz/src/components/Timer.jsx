import React, { useEffect, useState } from 'react'

function Timer({ setIsOver, setLeftTime, leftTime }) {
  
  const [time, setTime] = useState('')

  useEffect(() => {

    let intervalId = setInterval(() => {
      setLeftTime(prev => {

        if (prev <= 0) {
          clearInterval(intervalId)
          return 0;
        }
        return prev - 1;
      })
    }, 1000)

    return () => {
      clearInterval(intervalId)
    }
  }, [])


  useEffect(() => {
    if(leftTime === 0) {
      setIsOver(true)
    }

    let formattedTime = `${Math.floor(leftTime/60).toString().padStart(2, '0')} : ${(leftTime%60).toString().padStart(2, '0')}`

    setTime(formattedTime)
  }, [leftTime])

  return (
    <div>
      🕑 Time Left: <span className='text-red-600'>{ time }</span>s
    </div>
  )
}

export default Timer
