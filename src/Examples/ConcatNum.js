import React, { useState } from 'react'


export default function ConcatNum() {
   //1.hooks
   const[digits,setdigits]=useState('');
   //2.func defi
 
   let submit=(e)=>{
 // setdigits(e);
     setdigits(digits+e);
 
   }
   //3.return
   return (
     <>
        <button onClick={(e)=>{submit('0')}}>0</button> 
        <button onClick={(e)=>{submit('1')}}>1</button> 
        <button onClick={(e)=>{submit('2')}}>2</button>     
        <button onClick={(e)=>{submit('3')}}> 3</button>  
        <button onClick={(e)=>{submit('4')}}>4</button>     
        <button onClick={(e)=>{submit('5')}}>5</button>     
        <button onClick={(e)=>{submit('6')}}>6</button>     
        <button onClick={(e)=>{submit('7')}}>7</button>     
        <button onClick={(e)=>{submit('8')}}>8</button>     
        <button onClick={(e)=>{submit('9')}}>9</button>   
        <br></br> 
      <h1>{digits}</h1>
    
     
     
      </>
      )
}
