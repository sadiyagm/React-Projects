import React, { useEffect, useState } from 'react'
import './app.css'

export default function Memory() {

    const [state, setState] = useState(generateMemoryGame())
console.log(state)



    return (
        <>
            <div className='boxmain'>
                {
                    state.map((id, number, isflipped) => {
                        return<div className="box">
                            {isflipped?number:"?"}
                        </div>
                    })
                }
            </div>
        </>
    )

}

function generateMemoryGame() {
    const arr = Array.from({ length: 18 }, (_, index) => (index + 1))
    const grid = [...arr, ...arr].sort(() => Math.random() - 0.5)
    const cards = grid.map((item, index) => {
        return { id: index, number: item, isflipped: false }
    });

    return cards
}
