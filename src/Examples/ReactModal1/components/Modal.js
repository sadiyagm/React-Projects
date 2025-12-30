import React from 'react'

export default function Modal({ flag, setflag }) {

    return (
        <div className='modalmain'
        >
            <div className='modal' style={{
                display: flag ? "block" : "none", position: flag ? "absolute" : "", "z-index": flag ? "3" : "", "left": flag ? "383px" : ""
                , "opacity": flag ? "1.5" : "", "top": flag ? "96px" : "", backgroundColor: "white"
            }}>
                <h1> I am a model</h1>
                <button>close</button>
            </div>

        </div>
    )
}
