import { Button } from "bootstrap";
import { useEffect, useState } from "react";
import UsePwdGenerator from "./hooks/UsePwdGenerator";


export default function Pwd() {
    //1.hooks
    const [includeNum, setIncludeNum] = useState(false)
    const [includeChar, setIncludeChar] = useState(false)
    const [length, setLength] = useState(8)
    const [password, setPassword] = useState("")


    const handleCopy = () => {
        window.navigator.clipboard.writeText(password)

    }
    const execute = useCallback(() => {
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        let num = "0123456789"
        let sc = "!@#$%^&*~"
        let pwd = ""
        if (includeNum) str += num
        if (includeChar) str += sc
        for (let i = 0; i < length; i++) {
            const randomVal = Math.floor(Math.random() * str.length)
            pwd += str.charAt(randomVal)
        }
        return pwd
    }, [])
    // const GeneratePwd = () => {


    // }
    const handleSlider = (e) => {
        console.log(e.target.value)
        setLength(e.target.value)
    }

    useEffect(() => {
        let passVal = execute
        setPassword(passVal)
    }, [length])
    return (
        <div>
            <div>
                <input type="text" value={password}></input>
                <button onClick={handleCopy}>Copy</button>
            </div>
            <br />
            <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
                <input type="range" min="8" max="30" onChange={handleSlider}></input>
                <p>Length:{length}</p>
                <label>
                    <input type="checkbox" checked={includeNum} onChange={() => setIncludeNum(!includeNum)}></input>
                    Numbers
                </label>
                <label>
                    <input type="checkbox" checked={includeChar} onChange={() => setIncludeChar(!includeChar)}></input>
                    chracters
                </label>

            </div>
        </div>
    )
}