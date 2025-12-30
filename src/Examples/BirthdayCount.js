import React, { useState } from 'react'

export default function BirthdayCount() {
    //1.state
    const[days,getdays]=useState();
    const[months,getmonths]=useState();
    const[birthday,setbirthday]=useState();

    //2.fun
    const  calbirthday=(e)=>{
     setbirthday(new Date(e.target.value)) 
     //console.log(birthday)
    }
    const handleStartCountdown=(e)=>{
     e.preventDefault();

     const today = new Date();
    const nextBirthday = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate());
    console.log(nextBirthday)

    }
    //3.return 
  return (
    
    <div>

      <form onSubmit={handleStartCountdown}>
      <h1>Count Down To Birthday</h1>
          <div>
            <input type="date" onChange={(e)=>{calbirthday(e)}}></input>
            <label>Enter the bday</label>
            
          </div>
          <button type="submit" className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition" >
          Start Countdown
          </button>
        </form>
        
      {
        days && <h1>{days} days</h1>
       
      }
      {
          months && <h1>{months} months</h1>
      }
     
     <button>Reset</button>

    </div>

    
  )
}
