import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from "react-router-dom";


export default function Login() {
    //1.hooks
    const navigate = useNavigate()
    const[jwt,setjwt]=useState('');

    //2.fun def
    
     const homepage=()=>{
      let username=document.querySelector(".username");
    let password=document.querySelector(".password");
    const payload={
      "identifier":username.value,
      "password": password.value
    }
    fetch(`http://localhost:1337/api/auth/local`,{
      method:'POST',
	     headers:{
            'Accept':'application/json',
            'Content-Type':'application/json'},
         body:JSON.stringify(payload)})

    
    .then((res)=>{return res.json()})
    .then((data)=>{console.log(data.user.username)

      window.localStorage.setItem('username',data.user.username)
      window.localStorage.setItem('jwt',data.jwt)
      setjwt(data.jwt);

      if(data.jwt==null){
        alert('please enter correct usernameor password')
      }
      else{
       
       window.location.href='/home'
     

        }
    })
    .catch((err)=>{console.log(err)})
   
    //  

    }
    //3.return
  return (
<>
   <input className="m-3 username"type="text" placeholder='Enter username'></input> <br></br>
   <input className="m-3 password" type="password" placeholder='Enter password'></input>
   <button className="btn btn-primary" onClick={()=>{homepage()}}>Submit</button>

</>  )
}
