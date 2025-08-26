import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Tofarati from './assets/Tofarati.png'
import './App.css'
import { FaTools } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaPerson } from "react-icons/fa6";

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = "Tofarati Olofin"; // ✅ tab name
  }, []);

  return (
    <>
      <div>
        <h1>Tofarati Olofin</h1>
        <img src = {Tofarati} className = 'Tofarati' alt="Tofarati's photo"></img>
        <div className='Navbar'>
            <FaTools className='icon1'/>
            <BiSolidPhoneCall className='icon2'/>
            <FaPerson className='icon3'/>
        </div>
      </div>
    </>
  )
}

export default App
