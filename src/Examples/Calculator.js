import React, { useState } from "react";

export default function Calculator() {
  const [input, setinput] = useState('');
  const [allnum, setallnum] = useState([]);

  const onenum = (num) => {
      (input+num);
   
    console.log(input)
  };

  


  //const displayVal = input.join('');
  //console.log(displayVal)

  const onclear = () => {
    setinput('');
  };

  const total = () => {
  

    let x = input
    let total =eval(x)
    console.log(total)
    
  
    
    
   

    
  };

  return (
    <>
      <div className="mt-2 ps-2 ">
        <h1 className="d-flex justify-content-center">Calculator</h1>

        <div className="container text-center">
          <div className="row align-items-start">
            <div className="col">
              <button
                className="btn btn-primary button"
                id="values"
                onClick={(e) => {
                  onenum('1');
                }}
              >
                1
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum('2');
                }}
              >
                2
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum('3');
                }}
              >
                3
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum(4);
                }}
              >
                4
              </button>
            </div>
          </div>

          <div className="row align-items-start pt-2">
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum(5);
                }}
              >
                5
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum(6);
                }}
              >
                6
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum(7);
                }}
              >
                7
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum(8);
                }}
              >
                8
              </button>
            </div>
          </div>

          <div className="row align-items-start pt-2">
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum(9);
                }}
              >
                9
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum(0);
                }}
              >
                0
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum("+");
                }}
              >
                +
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum("-");
                }}
              >
                -
              </button>
            </div>
          </div>
          <div className="row align-items-start pt-2">
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum("*");
                }}
              >
                *
              </button>
            </div>
            <div className="col">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  onenum("/");
                }}
              >
                /
              </button>
            </div>
            <div className="col">
              <button className="btn btn-primary">(</button>
            </div>
            <div className="col">
              <button className="btn btn-primary">)</button>
            </div>
          </div>

          <div className="col  flex-row mb-0">
            <button
              className="btn btn-primary br-2 mt-17"
              onClick={() => {
                onclear();
              }}
            >
              clear
            </button>
            <button
              className="btn btn-primary ml-12 mt-14"
              onClick={() => {
                total();
              }}
            >
              =
            </button>
          </div>
        </div>

        <input type="text" className="mt-12" value={input}></input>
        <button>submit</button>
      </div>
    </>
  );
}
