import { useState } from 'react';
import './app.css'
// import Usetic_tac_toe from './Hooks/Usetic_tac_toe';

const Game = () => {
    const initialMatrix = Array(9).fill(null);
    const [matrix, setMatrix] = useState(initialMatrix);
    const [turn, setTurn] = useState(false)
    const [winner, setwinner] = useState('')

    const WINNING_PATTERNS = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]

    // const { matrix, calculateWinner, handleClick, getStatusMsg, resetGame } = Usetic_tac_toe()

    const resetGame = () => {
        let boxes = document.querySelectorAll('.btn-child')
        enableBoxes(boxes)
        setwinner("")
        setTurn(true)

    }
    const disableBoxes=(boxes)=>{
        for (let box of boxes) {
            box.setAttribute("disabled", true)


        }
    
    }
    const enableBoxes=(boxes)=>{
        for (let box of boxes) {
            box.innerText = ""
            box.disabled=false
        }
    }

    const Winner = (id) => {
        let boxes = document.querySelectorAll('.btn-child')

        for (let pattern of WINNING_PATTERNS) {
            console.log(pattern[0], pattern[1], pattern[2])
            let pos1 = boxes[pattern[0]].innerText
            let pos2 = boxes[pattern[1]].innerText
            let pos3 = boxes[pattern[2]].innerText

            // console.log(boxes[pattern[0]], boxes[pattern[1]], boxes[pattern[2]])
            if (pos1 != "" && pos2 != "" && pos3 != "") {
                if (pos1 == pos2 && pos2 == pos3) {
                    console.log('winner', pos1)
                    setwinner(pos1)
                    //disabled remaining boexes once winner is found
                    disableBoxes(boxes)

                }
            }
        }


    }

    const handlebtn = (id, e) => {
        let btn = document.querySelectorAll('.btn-child')

        if (turn) {
            btn[id].innerText = "X"
            setTurn(false)
            btn[id].setAttribute("disabled", true)
            // Winner(id)
        }
        else {
            btn[id].innerText = "O"
            setTurn(true)
            btn[id].setAttribute("disabled", true)
            Winner(id)
        }


    }


    return (
        <>
            <div className='container btn-main'>
                {
                    winner && <h1>Winner is {winner}</h1>
                }
                {
                    matrix.map((_, id) => {
                        return <>
                            <button key={id} className='btn-child' onClick={(e) => { handlebtn(id, e) }}>{""}</button>

                        </>

                    })


                }
                <button onClick={resetGame}>Reset</button>


            </div>
        </>
    )
}

export default Game;