import { useState, useEffect, useRef } from 'react'
import './App.css'

export const App = () => {
 const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(null);


  return (
    <div className='container'>
    <h1 id='otp-title'>
    OTP Generator
    </h1>
    <h2 id='otp-display'>
    Click 'Generate OTP' to get a code
    </h2>
    <p id='otp-timer' aria-live='polite'>
    
    </p>
    <button id='generate-otp-button'>
    Generate OTP
    </button>
      </div>
      )
  
  }

export default App
