import React, { useState } from 'react'


export default function FullName() {
    //1.hooks
    const[fullName,setFullname]=useState([]);

    //2.func defi
   
  
 let  showname=()=>{
  //let fn=;

  let initialNames={
    firstname:document.getElementById('firstname').value,
    middlename:document.getElementById('middlename').value,
    lastname:document.getElementById('lastname').value
  }
  
  //setFullname(initialNames.firtname+' '+initialNames.middlename+' '+initialNames.lastname)
  setFullname(initialNames)
  console.log(initialNames)


 }
  
  
    //3.return
    return (
      <>
     
     <input type="text" name="username" id="firstname" ></input>   
     <input type="text" name="username" id="middlename"></input>
     <input type="text" name="username" id="lastname"></input> 
     <button onClick={()=>{showname()}}>Show name</button>  
   { 
    fullName && <h1>{fullName.firstname} {fullName.middlename} {fullName.lastname}</h1>
  
   }

     
      
     
       </>
    );
  
}
