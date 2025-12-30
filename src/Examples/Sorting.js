import React, { useState } from 'react'

export default function Sorting() {
  //1.hooks
  const [num, setNum] = useState();

  //2.func defi
  let handlesubmit = () => {
    let num = document.getElementById("firstname");

    let array = num.value.split(",");
    console.log("before sort", array);

    for (let i = 0; i < array.length; i++) {
      array[i] = parseInt(array[i]);
    }
     setNum(array.sort((a, b) => a - b));
    // console.log("after sorted-->", x);
  };

  //3.return
  return (
    <>
      <input type="text" name="username" id="firstname"></input>
      <button
        onClick={() => {
          handlesubmit();
        }}
      >
        submit
      </button>
      {num && <h1>{num}</h1>}
    </>
  );

}
