import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState('black')

const handleclick=(color)=>{
  setColor(color)
}
  return (
    <>
      <div className="body" style={{backgroundColor:color}}>
        <div className="container">
        <button onClick={()=>handleclick('red')} className='red'>Red</button>
        <button onClick={()=>handleclick('green')} className='green'>Green</button>
        <button onClick={()=>handleclick('yellow')} className='yellow'>Yellow</button>
        <button onClick={()=>handleclick('pink')} className='pink'>Pink</button>
        <button onClick={()=>handleclick('olive')} className='olive'>Olive</button>
        <button onClick={()=>handleclick('purple')} className='purple'>purple</button>
        <button onClick={()=>handleclick('grey')} className='grey'>Grey</button>
        <button onClick={()=>handleclick('black')} className='black'>Black</button>
        <button onClick={()=>handleclick('white')} className='white'>White</button>
      </div>
      </div>
    </>
  )
}

export default App
