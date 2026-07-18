import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import ColorCard from './components/ColorCard'

function App() {

  const [selectedColor, setSelectedColor] = useState('transparent')



  const colors = ['red', 'green', 'blue', 'skyblue', 'olive', 'violet', 'pink', 'goldenrod']


  return (
    <>
      <h1>🎨 Color Switcher</h1>

      {
        colors.map((item) => (

          <Button key={item} color={item} setSelectedColor={setSelectedColor}>
            {item   /* this is children */} 
          </Button>
        ))
      }

      <ColorCard color={selectedColor} />

    </>
  )
}

export default App
