import React, { useState } from 'react'
import DiceRoll from './DiceRoll'

export default function App() {
    const[value,setValue]=useState()
    const rollDice=()=>{
         const ran= Math.floor((Math.random()*6)+1)
         setValue(ran)
    }
  return (
   <>
     <DiceRoll diceVal={value}/>
     <button onClick={rollDice}>Roll Dice</button>
     
   </>
  )
}
