import React, { useEffect, useRef, useState } from 'react'
import './app.css'

export default function StopWatch() {

    const [time, setTime] = useState({ hour: 0, minute: 0, second: 0 })
    const [flag, setFlag] = useState(false)
    const reference = useRef(null)
    //   console.log(reference.current)

    const handleTime = (e) => {
        e.persist(); // Prevent event pooling
        const name = e.target.name;
        let value = parseInt(e.target.value, 10) || 0


        let newtime = { ...time }

        newtime[e.target.name] = value
        newtime.minute += Math.floor(newtime.second / 60);
        newtime.second = newtime.second % 60;
        newtime.hour += Math.floor(newtime.minute / 60);
        newtime.minute = newtime.minute % 60;

        //(or)

        // setTime((prevValue) => {
        //     let newtime = { ...prevValue, [name]: value };
        //     newtime.minute += Math.floor(newtime.second / 60);
        //     newtime.second = newtime.second % 60;
        //     newtime.hour += Math.floor(newtime.minute / 60);
        //     newtime.minute = newtime.minute % 60;
        //     return newtime;
        // })
        console.log(time)
        setTime(newtime)



    }
    const handlebutton = () => {
        setFlag(!flag);


    }
    const handleReset = () => {
        clearInterval(reference.current)
        setFlag(false)
        time.hour = 0;
        time.minute = 0;
        time.second = 0;
        setTime(time)
        // (or)
        // setTime({hour:0,
        //     minute:0,
        //     second:0

        // })

    }
    useEffect(() => {
        if (flag) {

            if (time.hour.length === 0 && time.minute.length === 0 && time.second.length === 0) {
                return
            }

            reference.current = setInterval(() => {
                
                setTime((prevTime) => {
                    const data = { ...prevTime };
                    data.second--;
                    if (data.second < 0) {
                        data.minute--;
                        data.second = 59;
                    }
                    if (data.minute < 0) {
                        data.hour--;
                        data.minute = 59;
                    }
                    if (data.hour < 0) {
                        return { hour: "", minute: "", second: "" }
                    }
                    return data;
                });
            }, 1000);

            // Cleanup interval on component unmount or when flag changes
            return () => clearInterval(reference.current);
        }
    }, [flag]);

    return (
        <div className='main'>
            <h1>Count down timer</h1>
            <div className='input'>
                <input className='input-box' name="hour" value={time.hour} type="text" placeholder='hh' onChange={handleTime}></input>
                <input className='input-box' name="minute" value={time.minute} type="text" placeholder='mm' onChange={handleTime}></input>
                <input className='input-box' name="second" value={time.second} type="text" placeholder='ss' onChange={handleTime}></input>


            </div>
            <div>
                <button onClick={handlebutton}>{!flag ? "Start" : "Pause"}</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}
