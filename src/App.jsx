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
    useEffect(() => {
    
      if (timeLeft === null || timeLeft === 0) {
        return;
      }
    
      const interval = setInterval(() => {
    
         setTimeLeft(prevTime => prevTime - 1);
    
      }, 1000);
    
      return () => {
        clearInterval(interval);
      };
    
    }, [timeLeft]);
    
    return (
      <div className='container'>
    <h1 id='otp-title'>
    OTP Generator
    </h1>
    <h2 id='otp-display'>
    {otp || "Click 'Generate OTP' to get a code"}
    </h2>
    <p id='otp-timer' aria-live='polite'>
     {timeLeft === null
        ? ""
        : timeLeft === 0
        ? "OTP expired. Click the button to generate a new OTP."
        : `Expires in: ${timeLeft} seconds`}
    </p>
    <button id='generate-otp-button' onClick={generateOTP} disabled={timeLeft !== null && timeLeft > 0}>
    Generate OTP
    </button>
      </div>
      )
    };

export default App;
