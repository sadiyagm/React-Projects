import React, { useState } from 'react'
import './app.css'

export default function SelectableGrid({ rows, col }) {
    const [isMouseDown, setMouseDown] = useState(false);
    const [selectedBox, setSelectedBox] = useState([])

    const handleMouseDown = (boxnumber) => {
        setMouseDown(true)
        setSelectedBox([boxnumber])
        // console.log(boxnumber)

    }
    const handleMouseUp = () => {
        setMouseDown(false)
     

    }


    const handleMouseEnter = (boxnumber) => {
        if (isMouseDown) {
            const startbox = selectedBox[0];
            const endBox=boxnumber;
            const startrow = Math.floor((startbox-1)/col)
            const startcol = (startbox-1) %col
            const endrow = Math.floor((endBox-1)/col)
            const endcol = (endBox-1) %col
            const minRow=Math.min(startrow,endrow)
            const maxRow=Math.max(startrow,endrow)
            const minCol=Math.min(startcol,endcol)
            const maxCol=Math.max(startcol,endcol)

            const selected=[];
            for(let row= minRow;row<maxRow;row++){
                for(let col=minCol;col<maxCol;col++){
                    selected.push(rows*col+col+1)
                }
            }
            setSelectedBox(selected)





        }
    }

    return (
        <div className='grid' style={{ "--rows": rows, "--cols": col }}
            onMouseUp={handleMouseUp}
        >

            {
                [...Array(rows * col).keys()].map((cv, i) => {
                    return <div key={i} className={`s_num ${selectedBox.includes(i+1)?"selected":""}`} onMouseDown={() => { handleMouseDown(i + 1) }} onMouseEnter={() => { handleMouseEnter(i + 1) }}>{i + 1}</div>
                })
            }

        </div>
    )
}
