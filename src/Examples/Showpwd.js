import React, { useState } from 'react'


export default function showpwd () {
    let showpwd=(e)=>{
        let passwordField=document.getElementById("input")
        if (passwordField.getAttribute('type') === 'password') {
         passwordField.setAttribute('type', 'text');
       } else {
         passwordField.setAttribute('type', 'password');
       }
        console.log(passwordField.value);
        
        }
       
         //3.return
         return (
           <>
       
           <input type="password" name="password" id="input" />
           
           <i className="far fa-eye" id="togglePassword" onClick={(e)=>{showpwd(e)}}></i>
       
           </>
         );
       
}
