import React, { useState } from 'react'


export default function ConditionsAge() {
  //1.hooks
  const[details,setdetails]=useState([]);
  const[age,setage]=useState([]);
  //2.func defi

  let adddetails=()=>{
  
    let name = document.getElementById("name");
    let age = document.getElementById("age");

    console.log(name.value +' '+ age.value)
   // setdetails(name.value +' '+ age.value);
    let x = {
      name:name.value,
      age:age.value
    }
     // setdetails(x);
      details.push(x);
      setdetails([...details]);
      console.log(details)
    
    

  }

 let showWhoCanVote=()=>{
  let y =details.filter(obj=>obj.age>18)
  setage(y);
  console.log(age)
}
  //3.return
  return (
    <>
    
      <input type="text" name="username" id="name"placeholder="enter name"></input>
      <input type="text" name="username" id="age" placeholder="age"></input>
      <button onClick={()=>{adddetails()}}> add</button>
{
  details.map((cb)=>{
    return <h1>{cb.name}{cb.age}</h1>
  })
}      <button onClick={()=>{showWhoCanVote()}}>who can vote?</button>
        
       {
        age.map((cb)=>{
          return <h1>{cb.age}{cb.name}</h1>
        })
       }
      
     

     </>
     )

}
