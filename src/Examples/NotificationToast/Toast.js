import React, { useState } from 'react'
import './app.css'
import './constants/Hooks'

export default function Toast() {

    //1hooks

    const [show, setShow] = useState(false);
    const [data, setdata] = useState([])


    //2func
    const handleclose = (id) => {

        setdata(prevData => prevData.filter(item => item.id !== id));

        // let updatedData=data.filter((item) => item.id !== id)
        // setdata(updatedData)


        //    let x = data.splice(id,1)

        // setdata([...data])
        // console.log(data)




    }

    const CallToast = () => {
        return (
            <>

                <div className='showtoast'>
                    {
                        data?.map((cv, id) => {
                            return <>
                                <div key={cv.id} className='toast-msg' style={{
                                    backgroundColor: cv.color,
                                }}>
                                    <p>{cv.message}<button className="buttonmain" onClick={() => { handleclose(cv.id) }}>X</button> </p>
                                </div>
                            </>
                        })
                    }
                </div>

            </>
        )
    }

    const handleToast = (message, color) => {
        const id = new Date().getTime()
        setdata([...data, { id: id, color: color, message: message }])


        setTimeout(() => {
            handleclose(id)

        }, 5000);


    }


    return (
        <div className='Toastmain'>

            <button onClick={() => { handleToast("Success Toast", "green") }}>Success Toast</button>
            <button onClick={() => { handleToast("Warning Toast", "blue") }}>Warning Toast</button>
            <button onClick={() => { handleToast("Info Toast", "orange") }}>Info Toast</button>
            <button onClick={() => { handleToast("Error Toast", "red") }}>Error Toast</button>
            <CallToast />

        </div>
    )
}
