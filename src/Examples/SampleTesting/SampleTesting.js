import React, { useState, useRef, useEffect, createContext, useReducer, useMemo, useCallback, useContext } from "react";
import "../SampleTesting/style.css"
import { BrowserRouter, Link, Route, Routes, useMatch } from "react-router-dom";


export default function SampleTesting() {
    const [value, setValue] = useState(1)

    console.log("first of the code")
    const handleClick = () => {
        // setValue(value + 1)
        // setValue(value + 1)
        // setValue(value + 1)
        // setValue(value + 1) ///executed only once perclick , as it is sent in batches 


        setValue(prev=>prev+1)
         setValue(prev=>prev+1)
        setValue(prev=>prev+1)
        setValue(prev=>prev+1) //here it is executed all at one click 

    }
    console.log(value)
    return (
        <div>
            <button onClick={handleClick}>ClickMe</button>
        </div>
    )
}
