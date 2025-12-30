import React from 'react'

export default function Interview() {
    console.log("first of the code")
    const handleClick=()=>{
        console.log("clicked")
    }
  return (
    <div>
        <button onClick={handleClick}>ClickMe</button>
    </div>
  )
}
