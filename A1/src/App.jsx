import { useState } from 'react'
import './App.css'

function App() {
  const [value, setValue] = useState(500)

  const handleChange = (e) => {
    const num = e.target.value * 10;
    const newNum = num - (num % 50)
    setValue(newNum)
  }
  

  return (
    <div className='container'>
      <input type="range" name="" id="" onChange={handleChange} className='slider'/>
      
      <div className="values">
        <div className="low">${0}</div>
        <div className="high">${value}</div>
      </div>
    </div>
  )
}

export default App
