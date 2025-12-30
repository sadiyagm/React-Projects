import React, { useEffect, useState } from "react";

export default function PasswordCheck() {
  //1.Hooks
  const [message, setMessage] = useState(['']);
  const [inputValue, setInpuValue] = useState("");
  //2.fundefi
  // const input = document.querySelector('.input1');
  // const value = input.value

  const Validate = () => {
    console.log(inputValue);

    const regex = /\d/;
    const regex1 = /[^A-Za-z0-9]/;
    const doesItHaveNumber = regex.test(inputValue);
    const doesItHaveSC = regex1.test(inputValue);
    const msgs = []
    if (!(inputValue.length > 5 &&  inputValue.length < 12)) {
     
        msgs.push("please enter passwrod less or equal to 12 chracters");
     // return setMessage(msg);
    
    } 

    if (doesItHaveNumber == false) {
       msgs.push("Please enter atleast 1 number");

    } 
    
    if (doesItHaveSC == false) {
        msgs.push("plsese enter atleast one special chracter ");
      
    } 
    //setMessage('Passorwd Accepted')
    setMessage(msgs);
  };

  //3.return
  return (
    <div>
      <input
        type="text"
        className="m-2 input1"
        onChange={(e) => {
          setInpuValue(e.target.value);
        }}
      ></input>
      <label>Enter the password</label>
      <br></br>
      <button className="btn btn-primary m-2" onClick={() => Validate()}>
        Validate Password
      </button>
      {message && <h1>{message} </h1>}
    </div>
  );
}
