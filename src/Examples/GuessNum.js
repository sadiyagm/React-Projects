import React, { useState } from 'react'

export default function GuessNum() {
    //1.hooks
    const[randomnum,setrandom]=useState()
    const [usernumber,setusernum]=useState();
    const [message,setmessage]=useState();
    //2.fun def

     function randomNum(){
        let number=Math.floor(Math.random()*20)
        console.log(number)
        setrandom(number);
     }
    // let usernum = document.querySelector('.usernum')
     //setusernum(usernum.value)
     const usernum=(e)=>{
        setusernum(e.target.value)
     }
     const checknum=()=>{
        randomNum();

        while(randomnum!==usernumber){
         setmessage("please enter correct number")
        }
         setmessage("congractulations you ahve entere an correct num")
     }

    //3.retur
  return (
    <div>
     <input type="text" className='usernum' onChange={(e)=>{usernum(e)}}></input>
     <label>Enter the num</label> 
     <br></br>  
     <button onClick={checknum}>Submit</button>
     {randomnum&&<h1>computer generated random nums is {randomnum} and user enter number is{usernumber}</h1>}
    {message && <h1>{message}</h1>}
    </div>
  )
}
