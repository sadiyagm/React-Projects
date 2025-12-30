import React, { useState } from 'react'


export default function PrintingName() {
  //1.hooks
  const[name,setName]=useState();

  //2.func defi
 
let call=()=>{

  let elem=document.getElementById('username');
  setName(elem.value);


}
  //3.return
  return (
    <>
    <input type="text" id="username" name="username" />
    <button variant="primary" onClick={(event)=>{call(event)}}>Submit</button>
    {
      name && <h1>Hello {name}</h1>
    }
   
     </>
  );

}
