import React, { useState } from 'react'


export default function CounterInc() {
  //1.hooks
  const [count, setcount] = useState(0);
  let elem = document.querySelector(".btn");


  //2.fn definition
  let click = () => {
    setcount(count+1);
    
    console.log(count);
  };
setcount
  //3.return
  return (
    <>
      <h1>Add on Event</h1>
      <button className="btn btn-primary" onClick={() => {(count+1); }}>
        Click {count}
      </button>
    </>
  );
}