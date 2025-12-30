// import "./styles.css";
import { useState, useRef, useEffect, createContext, useReducer, useMemo } from "react";
import "../SampleTesting/style.css"
import { BrowserRouter, Link, Route, Routes, useMatch } from "react-router-dom";



export default function WithMemo() {

    const [text, setText] = useState("")
    const [count, setCount] = useState(0)
    const result =useMemo(() => {
        let total = 0
        for (let i = 1; i < 1000000000; i++) {
            total += i
        }
        return total
    }, [count])


    return (
        <div>
            <input type="text" onChange={(e) => setText(e.target.value)}></input>
            <button onClick={() => setCount(count + 1)}>Click</button>
            <h4>Count:{count}</h4>
            <p>result :{result}</p>
        </div>
    )
}
