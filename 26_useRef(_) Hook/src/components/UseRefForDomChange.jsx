import React, { useRef } from 'react'

function UseRefForDomChange() {

  const divRef = useRef()

  // accessing the DOM use useRef()
  function handleClick() {
    divRef.current.style.backgroundColor = 'red'
    divRef.current.style.borderRadius = '50%'
    divRef.current.style.transition = 'all .5s ease-in-out'

    divRef.current.click()  // this will trigger the onClick event of the div
  }

  return (
    <>
      <div
        ref={divRef}
        onClick={() => {console.log('div is clicked')}}
        className='size-40 bg-amber-500'></div>
      <br />
      <button onClick={handleClick}>Make Circle</button>
    </>
  )
}

export default UseRefForDomChange
