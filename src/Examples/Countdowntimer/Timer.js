import { useState } from 'react';
import '../Countdowntimer/timer.css'

export default function Timer() {
    //1 hooks   
    const [start, setstart] = useState(false)
    const [stop, setstop] = useState(false)
    const [hr, sethr] = useState('0')
    const [min, setmin] = useState('0')
    const [sec, setsec] = useState('0')


    let hour = document.querySelector('.input1')
    let minute = document.querySelector('.input2')
    let second = document.querySelector('.input3')
    let countdownTimer =null;

    //2.func

    const startbtn = () => {

        if (hour.value == 0 && minute.value == 0 && second.value == 0) return;

        function startInterval() {
            setstart(true)
            setstop(true)
        }
        startInterval()

        countdownTimer = setInterval(() => {
            timer()
        }, 1000);
    }


    function stopInterval(state) {
        let startbutton = document.querySelector('.s_start')
        startbutton.innerHTML = state === "pause" ? "continue" : "start"
        setstart(false)
        setstop(false)
        clearInterval(countdownTimer)

    }
    function timer() {

        if (second.value > 60) {
            minute.value++
            second.value = parseInt(second.value) - 59
        }
        if (minute.value > 60) {
            hour.value++
            minute.value = parseInt(minute.value) - 60
        }
        if (hour.value == 0 && minute.value == 0 && second.value == 0) {
            hour.value = ""
            minute.value = ""
            second.value = ""

            stopInterval()
        }

        else if (second.value != 0) {
            second.value = `${second.value <= 10 ? "0" : ""}${second.value - 1}`
        }
        else if (minute.value != 0 && second.value == 0) {
            second.value = 59
            minute.value = `${minute.value <= 10 ? "0" : ""}${minute.value - 1}`
        }
        else if (hour.value != 0 && minute.value == 0) {
            minute.value = 60
            hour.value = `${hour.value <= 10 ? "0" : ""}${hour.value - 1}`

        }
    }


    const callhr = (e) => {
        sethr(e.target.value)

    }
    const callmin = (e) => {
        setmin(e.target.value)
    }
    const callsec = (e) => {
        setsec(e.target.value)
    }
    const reset = () => {
        hour.value = ""
        minute.value = ""
        second.value = ""
        stopInterval()
    }
    const stopbtn = () => {
        stopInterval('pause')
    }


    return (
        <div>
            <h1 className="text-center pt-5">Count Down Timer</h1>
            < div className="container pt-5">
                <div className="row container text-center s_row">
                    <div className="col ">
                        <h4>Hour</h4>
                        <div>
                            <input className="s_input input1" type="number" maxLength="2" placeholder='00' value={hr}
                                onChange={callhr}></input>
                        </div>
                    </div>
                    <div className="col">
                        <h4>Minutes</h4>
                        <div>
                            <input className="s_input input2" type="number" maxLength="2"
                                placeholder='00' value={min} onChange={callmin}></input>

                        </div>
                    </div>
                    <div className="col">
                        <h4>Seconds</h4>
                        <div>
                            <input className="s_input input3" type="number" maxLength="2" value={sec}
                                placeholder='00' onChange={callsec}></input>
                        </div>
                    </div>
                </div>
                <div className="text-center pt-5 s_button">
                    <button className={`btn btn-success s_start ${!start ? "" : "disnon"}`} onClick={startbtn}>Start</button>
                    <button className={`btn btn-danger  s_stop ${!stop ? "disnon" : ""}`} onClick={stopbtn}>stop</button>
                    <button className='btn btn-primary  s_reset' onClick={reset}>Reset</button>


                </div>
            </div>

        </div>
    )
}