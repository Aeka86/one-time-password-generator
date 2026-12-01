import { useState, useEffect, useRef } from 'react'
import './App.css'

export const App = () => {
 const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(null);
  const generateOTP = () => {
    setTimeLeft(5);
       const newOTP = Math.floor(100000 + Math.random() * 900000);
        setOtp(newOTP.toString());
  }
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

export default App;
