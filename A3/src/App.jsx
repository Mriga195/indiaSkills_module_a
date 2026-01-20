import { useState } from 'react'
import image1 from "../public/1.jpg"
import image2 from "../public/2.jpg"
import image3 from "../public/3.jpg"
import image4 from "../public/4.png"
import './App.css'

function App() {
  let number = 0;
  const [count, setCount] = useState(0)
  const incrementNum = () => {
    number++;

    setCount(number)
  }

  setInterval(incrementNum, 1000)

  return (
    <>
    <img src={image1} alt="" className={`img img0`}/>
    <img src={image2} alt="" className={`img img1`}/>
    <img src={image1} alt="" className={`img img2`}/>
    <img src={image2} alt="" className={`img img3`}/>
    </>
  )
}

export default App
