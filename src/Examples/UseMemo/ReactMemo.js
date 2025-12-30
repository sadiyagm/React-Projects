// import "./styles.css";
import React, { useState, useRef, useEffect, createContext, useReducer, useMemo } from "react";
import "../SampleTesting/style.css"
import { BrowserRouter, Link, Route, Routes, useMatch } from "react-router-dom";



export default function ReactMemo () {

    const [count, setCount] = useState(0)

    const user = useMemo(() => ({ name: "sadiya", age: 31 }), [])
    console.log("parent rendered")
    // const Child = ({ user }) => {
    //     console.log("child rendered")
    //     return (
    //         <>
    //             <h1>user:{user.name}</h1>
    //         </>
    //     )
    // }


    return (
        <div>
            <button onClick={() => setCount(count + 1)}>Click</button>
            <h4>Count:{count}</h4>
            <Child user={user} />
        </div>
        //without React.Memo if i click  , parent and child component is getting rendered,if i dont want child to be rendered , I can use React.memo
    )
}
const Child = React.memo(({ user }) => {
    console.log("child rendered")
    return (
        <>
            <h1>user:{user.name}</h1>
        </>
    )
}) ///u shd include at last 