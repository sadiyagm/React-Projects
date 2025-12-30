// import "./styles.css";
import { useState, useRef, useEffect, createContext } from "react";
import "../SampleTesting/style.css"
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Component from "./Component.js";
import UseProvider from "./UseProvider.js";

export const createContextdata = createContext()

export default function SampleTesting() {

    const [data, setData] = useState({ name: "sadiya" })


    return (

        <div className="App">
            <UseProvider>
                <Component />
            </UseProvider>


        </div >
    );
}
