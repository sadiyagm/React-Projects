import React, { useEffect, useRef, useState } from 'react'
import data from './data.json'
import './css/app.css'

export default function CrouselMain() {

    //1
    const [image, setimage] = useState([])
    const [imagenum, setimagenum] = useState(0)
    const intervalRef = useRef(null);
    //2.func



    const handlePrev = () => {
        if (imagenum < 0) {
            setimagenum(data.length - 1)
        }
        else {
            setimagenum(imagenum - 1)

        }

    }

    const handlenext = () => {

        //cannot write
        // if (imagenum == data.length - 1) {

        //     setimagenum(0)
        // }
        // else{
        //     setimagenum(imagenum+1)
        // }

        setimagenum(
            (prev) => {
                if (prev == data.length - 1) {

                    return 0
                }
                return prev + 1
            })
    }

    const startAutoplay = () => {
        intervalRef.current = setInterval(() => {
            handlenext();
        }, 1000);
    };

    const stopAutoplay = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const handleEnter = () => {
        console.log('enter')

        // return () => {
        //     clearInterval(reference.current)
        // }
        stopAutoplay()

    }

    const handleLeave = () => {
        console.log('levave')
        // reference.current = setInterval(() => {
        //     handlenext();
        // }, 1000);
        startAutoplay()
    }
    useEffect(() => {
        setimage(data)
        // reference.current = setInterval(() => {
        //     handlenext();
        // }, 1000);
        // return () => {
        //     clearInterval(reference.current)
        // }

        startAutoplay();

        return () => {
            stopAutoplay();
        };
    }, [])


    return (
        <div className='CrouselMain'>

            <div className='leftArrow'>
                <button className="btn " onClick={handlePrev}>{'<'}</button>
            </div>
            <div className='img-main' onMouseEnter={handleEnter} onMouseLeave={handleLeave}>


                <img src={data[imagenum].download_url} alt={data[imagenum].author}

                ></img>

            </div>

            <div className='rightArrow'>
                <button className="btn " onClick={handlenext}>{'>'}</button>
            </div>
        </div>
    )
}
