import React, { useState } from 'react'
import Modal from './components/Modal'
import { Button } from 'bootstrap'
import '../ReactModal1/components/app.css'
import { useSearchParams } from 'react-router-dom'

export default function ModalMain() {
    const [flag, setflag] = useState(false)
    const handleModal = () => {
        setflag(!flag)
    }
    const handleclose=()=>{
                setflag(!flag)

    }
    return (
        <>
                <div className='openmodal'  style={{position:flag?"absolute":"","z-index":flag?"2":"",opacity:flag?"0.5":""}}
                onClick={handleclose}
                >
                    <button onClick={handleModal}>
                        Open Modal
                    </button>
            </div>
                 <Modal flag={flag} setflag={setflag} />




        </>
    )
}
