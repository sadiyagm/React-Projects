import { useState } from "react";


const initialMatrix = Array(9).fill(null);

const Usetic_tac_toe = () => {
    const [matrix, setMatrix] = useState(initialMatrix);
    const [isXNext, setIsXNext] = useState(true);
    const WINNING_PATTERNS = [,
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]
    const calculateWinner = () => {
        // for (let i = 0; i < WINNING_PATTERNS.length; i++) {
        //     const [a, b, c] = WINNING_PATTERNS[i];
        //     if (currenBoard[a] && currenBoard[a]===currenBoard[b] &&currenBoard[b]===currenBoard[c] ){
        //         return currenBoard[a];
        //     }
        // }
        return null;
    }
    const handleClick = (index) => {
        console.log(matrix)
        const winner = calculateWinner(matrix);
        if (winner || matrix[index]) return;
        const newMatrix = [...matrix]
        newMatrix[index] = isXNext ? "x" : "o";
        setMatrix(newMatrix)
        setIsXNext(!isXNext)
    }
    const getStatusMsg = () => {
       const winner= calculateWinner(matrix)
       if(winner) return `PLayer ${winner} is winenr`
       if(!matrix.includes(null)) return `Its a draw`
       return `Player ${isXNext?"X":"O"} turn`
    }

    const resetGame = () => { }

    return { matrix, calculateWinner, handleClick, getStatusMsg, resetGame }



}

export default Usetic_tac_toe;