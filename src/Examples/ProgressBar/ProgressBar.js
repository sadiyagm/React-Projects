import { useEffect, useState } from 'react';
import './App.css'

const Progress = ({ arr }) => {
    const [animatedProgress, setanimatedprogress] = useState(0);

    useEffect(() => {   
        setTimeout(() =>
            setanimatedprogress(arr)
        , 200)
    }, [arr])

    return (
        <>
            <div className="s_main">
                <div className='s_progress' style={{
                    // width: `${arr}%`, //over here it is repainting again and again
                    transform:`translateX(${animatedProgress-100}%)`, //here it optimizes the performance
                    "color": animatedProgress < 5 ? "black" : "white"
                }}
                    role="progressbar" aria-valuenow={animatedProgress} aria-valuemax="100" aria-valuemin="0"
                >

                    <p>{animatedProgress}%</p>
                </div>

            </div>
        </>
    )
}

export default function ProgressBar() {
    const arr = [40, 30, 65];


    return (

        <>
            {
                arr.map((cv) => {
                    return <Progress arr={cv} />
                })
            }

        </>
    )
}