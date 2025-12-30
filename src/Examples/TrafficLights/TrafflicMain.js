import React, { useEffect, useState } from 'react'
import './traffic.css'

export default function TrafflicMain() {
    const [color1, setcolor1] = useState("")
    const [color2, setcolor2] = useState("")
    const [color3, setcolor3] = useState("")
    const [state, setState] = useState([{ id: 1, hide: false, color: "" }, { id: 2, hide: false, color: "" }, { id: 3, hide: false, color: "" }])

    const colors = ["red", "yellow", "green"]

    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function showAndHide(id, value, color) {
        const newdata = [...state]
        newdata[id] = {
            ...newdata[id],
            hide: value,
            color: color
        }
        setState(newdata)


    }
    const start = async () => {
        showAndHide(0, true, "red")
        await delay(4000)
        showAndHide(0, false, "")
        await delay(4000)
        showAndHide(1, true, "yellow")
        await delay(4000)
        showAndHide(1, false, "yellow")
        await delay(4000)
        showAndHide(2, true, "green")
        await delay(4000)
        showAndHide(2, false, "green")

        start()

    }


    useEffect(() => {
        start()


    }, [])


    return (
        <div>TrafflicMain


            {
                state.map((cv, id) => {
                    return <div className='singnal1' style={{ backgroundColor: cv.hide ? cv.color : "" }}></div>
                })
            }

        </div>
    )
}
