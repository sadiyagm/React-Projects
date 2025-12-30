import React, { useMemo, useRef, useState } from 'react'

export default function SampleParent() {
  //.hooks
  const [counter,setCounter]= useState(0);
  const[input,setinput] = useState(0);
  //2.fun def


function Addnum(num){
  for(let i=0;i<=10000000000;i++){
    return num+1;
  }
}

//let sum =Addnum(parseInt(input))
const submitnum = (e)=>{
setinput(e.target.value)
}
let sum =useMemo(()=>Addnum(parseInt(input)),[input])
  
  return (
    <>
   <input type="number" onChange={(e)=>{submitnum(e)}}></input>
   <h1>{sum}</h1>
 <button className='btn btn-primary' onClick={()=>{setCounter(counter+1)}}>click me {counter}</button>
    </>
   
  )
}


