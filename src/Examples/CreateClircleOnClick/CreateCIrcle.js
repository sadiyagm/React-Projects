import React, { useState, useRef, useEffect, createContext, useReducer, useMemo, useCallback, useContext } from "react";
import "../SampleTesting/style.css"
import { BrowserRouter, Link, Route, Routes, useMatch } from "react-router-dom";



export default function CreateCircle() {
    const [cords, setCords] = useState([])
    const Radius = 50;
    const drawCircle = (e) => {
        console.log(e)
        const { clientX, clientY } = e
        const newCords = {
            top: clientX - Radius,
            left: clientY - Radius,
            bottom: clientY - Radius + (Radius * 2),
            right: clientX - Radius + (Radius * 2),
            background: "red"
        }
        setCords((prev) => {
            return [...prev, newCords]
        })
    }
    const Circle = ({ top, left, background }) => {
        return (
            <div className="circle" style={{ top, left, background }}>

            </div>
        )

    }

    useEffect(() => {
        document.addEventListener('click', drawCircle)

        return () => {
            document.removeEventListener('click', drawCircle)
        }
    }, [])
    return (

        <>
            <div className="App">
                {
                    cords.map((cv, id) => {
                        return <Circle key={id} top={cv.top} bottom={cv.bottom} background={cv.background} />
                    })
                }
            </div>
        </>




    )
}
