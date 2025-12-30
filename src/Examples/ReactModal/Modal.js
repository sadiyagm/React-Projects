import React, { useEffect, useRef, useState } from 'react'
import './app.css'
import { useSearchParams } from 'react-router-dom'

export default function Modal() {
    const [showModel, setShow] = useState(false)
    const ref = useRef(null);
    const handleShow = () => {
        setShow(true)
        // console.log(showModel)

    }
    const handleClose = () => {
        setShow(false)
    }

    useEffect(() => {
                console.log('loading started')

        const handleClickOutside = (e) => {
                    console.log('handleclickoutside created')

            console.log('ref.current-->',ref.current)
            console.log('e.target-->',e.target)


            if (ref.current && !ref.current.contains(e.target)) {
                handleClose();
            }
            

        };

        document.addEventListener('click', handleClickOutside, true);
        console.log('loading ended')

        return () => {
            document.removeEventListener('click', handleClickOutside, true);
                    console.log('loading exited')

        };
    }, []);

    return (
        <div className='modelmain'>
            <div>
                <button onClick={handleShow}>Show Model</button>
            </div>
            <div>
                <div className='modalBox' style={{ display: showModel ? "block" : "none" }} ref={ref}>
                    <p >A paragraph is a distinct unit of writing, typically composed of multiple sentences, that focuses on a single idea or topic. It serves as a building block for longer pieces of text, helping to organize and structure information for the reader. Paragraphs usually begin with an indentation and consist of a topic sentence,
                        supporting sentences, and sometimes a concluding sentence. </p>
                    <button onClick={handleClose}>close</button>
                </div>
            </div>


        </div>
    )
}
