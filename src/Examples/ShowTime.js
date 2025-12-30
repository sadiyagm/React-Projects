import React, { useState } from 'react'


export default function ShowTime() {
   //1.hooks
   const[time,setTime]=useState();

   //2.func defi
  
 let call=()=>{
 let currentTime =new Date();
 setTime(currentTime.toLocaleTimeString());
 console.log(currentTime.toLocaleTimeString());
 
 

 
 }
   //3.return
   return (
     <>
    
     <button variant="primary" onClick={()=>{call()}}>Submit</button>
     {
       time &&  <h1>{time}</h1>
     }
    
     
    
      </>
   );

}
