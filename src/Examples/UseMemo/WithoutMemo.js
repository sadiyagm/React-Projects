// import "./styles.css";
import { useState, useRef, useEffect, createContext, useReducer, useMemo } from "react";
import "../SampleTesting/style.css"
import { BrowserRouter, Link, Route, Routes, useMatch } from "react-router-dom";



export default function SampleTesting() {

    const [count, setCount] = useState(0)
    const largecalc = () => {
        let total = 0
        for (let i = 1; i < 1000000000; i++) {
            total += i
        }
        return total
    }

    let result = largecalc()  //every time when there is chnage in state ,this func is called and mkaes it slow

    return (
        <div>
            <button onClick={() => setCount(count + 1)}>Click</button>
            <h4>Count:{count}</h4>
            <p>result :{result}</p>
        </div>
    )
}
