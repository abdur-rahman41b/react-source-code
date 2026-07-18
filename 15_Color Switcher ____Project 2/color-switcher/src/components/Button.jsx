import React from 'react'

function Button({ children, color, setSelectedColor }) {
  
  function setColor() { // to call the setSelectedColor, i need to create a function, i can't call it directly in the button
    setSelectedColor(color)
  }

  return (
    <button onClick={ setColor // when the button is clicked, the color is set to the color of the button

    } style={{backgroundColor: color}}>
      {children}
    </button>
  )
}

export default Button
