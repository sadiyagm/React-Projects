// import "./styles.css";
import { useState, useRef, useEffect, createContext, useReducer } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";


export const createContextdata = createContext()

export default function Example1() {
    const reducer = (checked) => {
        return !checked
    }

    const [checked, toggle] = useReducer(reducer, false)


    return (

        <div className="App">

            <input type="checkbox" onChange={toggle}></input>
            {checked ? "checked" : "unchecked"}

        </div >
    );
}
