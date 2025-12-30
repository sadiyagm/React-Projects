import React, { useState } from 'react'
import './app.css'

export default function GameMain() {
    const [players, setPlayers] = useState([{ name: "player1", score: 0, gameset: "" }, { name: "player2", score: 0, gameset: "" }])
    let game = ["stone", "paper", "scissor"]
    const [msg, setmsg] = useState('')
    const [flag, setflag] = useState(false)


    const GenerateRandom = () => {
        let gameValue = Math.floor(Math.random() * game.length)
        return gameValue
    }



    const handlegame = (id) => {
        setmsg('')
        const newval = [...players]

        newval[id].gameset = game[GenerateRandom()]
        setPlayers(newval)

        if (newval[0].gameset != "" && newval[1].gameset != "") {
            console.log(newval[0].gameset, newval[1].gameset)
            if (newval[0].gameset === "stone" && (newval[1].gameset === "paper" || newval[1].gameset === "scissor")) {
                setmsg("player1 is winner")
                setflag(true)
            }
            if ((newval[0].gameset == "scissor" && (newval[1].gameset == "paper"))) {
                setmsg("player1 is winner")
                setflag(true)
            }
            if (newval[1].gameset === "stone" && (newval[0].gameset === "paper" || newval[0].gameset === "scissor")) {
                setmsg("player2 is winner")
                setflag(true)
            }
            if ((newval[1].gameset == "scissor" && (newval[0].gameset == "paper"))) {
                setmsg("player2 is winner")
                setflag(true)
            }
            if (newval[0].gameset === newval[1].gameset) {
                setmsg("Its a draw")
                setflag(true)
            }




        }


    }
    const handlereset = () => {
        setflag(false)
        setmsg("")
        const newval = [...players]

        newval[0].gameset = ""
        newval[1].gameset = ""
        setPlayers(newval)

    }
    return (
        <div>
            <h1>Stone Paper Scissors Game</h1>
            <div className='playersmain'>
                {
                    players.map((cv, id) => {

                        return <div>
                            <button className="" onClick={() => { handlegame(id) }} disabled={flag}>{cv.name}</button>
                            <div className='gameset'> {cv.gameset}</div>
                        </div>

                    })
                }


            </div>
            <div className='msg'>
                <p>{msg}</p>
            </div>

            <button onClick={handlereset}>Reset Game</button>
        </div>
    )
}
