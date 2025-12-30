import React, { useState } from "react";

export default function TrafficSigna() {
  //1.hooks area
  const [color, setcolor] = useState("");
  //2.fun def

  const time = [1000, 10000, 5000];
  //first.style.backgroundColor="red"
  //   const myTimeout1 = setInterval(first, 5000);
  //   const myTimeout2 = setTimeout(, 5000);
  //   const myTimeout3 = setTimeout(third, 5000);
  const changecolor = () => {
    const first = document.querySelector(".first");
    const second = document.querySelector(".second");
    const third = document.querySelector(".third");
    first.classList.add("show");
   
    function delay(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    async function cycleElements() {
      // Step 1: Hide 'first' and show 'second'
      first.classList.remove("show");
      second.classList.add("show");
      await delay(time[0]);
    
      // Step 2: Hide 'second' and show 'third'
      second.classList.remove("show");
      third.classList.add("show");
      await delay(time[1]);
    
      // Step 3: Hide 'third' and show 'first'
      third.classList.remove("show");
      first.classList.add("show");
      await delay(time[2]);
    
      // After completing a full cycle, call cycleElements again to start the next cycle
      cycleElements(); // Recursively call the function to repeat the process
    }
    
    // Start the recursive cycle
    cycleElements();

 //------------------2nd method------------------------------------

//  function timeout(){

//   setInterval(() => {
//     setTimeout(() => {
//       first.classList.remove("show");
    
//       second.classList.add("show");
//       setTimeout(() => {
//         second.classList.remove("show")
//         third.classList.add("show")
//         setTimeout(()=>{
//           third.classList.remove("show")
//           first.classList.add("show");
    
//         },time[2])
//         }, time[1]);
  
// }, time[0])
//       }, 25000);
    
// }

// timeout();
      

 };

  return (
    <div>
      <div className="first"></div>
      <div className="second"></div>
      <div className="third"></div>
      <button
        onClick={() => {
          changecolor();
        }}
      >
        Start
      </button>
    </div>
  );
}
