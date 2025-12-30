import React, { useState } from 'react'


export default function BackgroundClr() {
  //1.hooks
  const [usecolor, setuseColor] = useState();
  const [color, setcolor] = useState()
  //2.func defi
  let submitColor = () => {
    setuseColor(color)

  }
  const handleinput = (e) => {
    setcolor(e.target.value)
  }
  //3.return
  return (
    <>

      <div id="box" ></div>
      <input type="text" name="username" id="color" onChange={handleinput} style={{ backgroundColor: usecolor }}></input>
      <button onClick={() => { submitColor() }}>Click</button>
    </>
  )
}
