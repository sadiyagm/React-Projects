import { useEffect, useState } from "react"
import UseThrottle from "./UseThrottle";

export default function ThrottleMain() {

    const [windowSize, setWindowSize] = useState({ height: window.innerHeight, width: window.innerWidth });
    const handleresize = () => {
        setWindowSize({
            height: window.innerHeight, width: window.innerWidth 
        })
    }
    const handleThrottlesize=UseThrottle(handleresize,500)

    useEffect(() => {
        window.addEventListener("resize", handleresize)

        return ()=>{
            window.removeEventListener("resize",handleresize)
        }
    }, [])

    return (
        <>
            <h1>windowSize:{windowSize.height}*{windowSize.width}</h1>
        </>
    )
}