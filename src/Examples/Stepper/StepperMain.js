import { useRef, useState } from 'react'
import './app.css'

export default function StepperMain() {
    const [status, setstatus] = useState([{ name: "Customer Info", msg: "Provide your contact details", status: "Incomplete" },
    { name: "Shipping Info", msg: "Enter your Shipment Info", status: "Incomplete" },
    { name: "Payment", msg: "Enter Payment", status: "Incomplete" },
    { name: "Delivered", msg: "Your Order has been delivered", status: "Incomplete" }
    ])

    const [currentId, setcurrentid] = useState(0)
    const [isCompleted, setCOmpleted] = useState(false)
    const[width,setwidth]=useState();
    const inputref=useRef(null);
    console.log(inputref)
    if(inputref.current){
        inputref.current.style.width=`${33*currentId}%`
    }

    const handlenextBtn = () => {
        if (currentId == status.length - 1) {
            setCOmpleted(true)
        }
        else {
            setcurrentid(currentId + 1);


        }



    }


    return (
        <>

            <h1>Checkout</h1>

            <div className='s_main'>
                {
                    status.map((cv, idx) => {
                        return <div key={idx} className='s_stepper'>
                            <div className={`s_number ${currentId == idx ? "Active" : ""} ${ idx< currentId ||isCompleted? "Completed" : ""}`}>
                                <h3>{idx + 1}</h3>





                            </div>
                            <div className='s_name'><h3>{cv.name}</h3></div>
                        </div>
                    })
                }
                <div className='p-main'>
                    <div className='progress' ref={(input) => (inputref.current = input)}> </div>
                </div>

            </div>
            <div>
                <h3>{status[currentId].msg}</h3>
                <button className="btn1 btn-primary" onClick={handlenextBtn} hidden={isCompleted ? true : false}>{currentId == status.length - 1 ? "Finish" : "Next"}</button>

            </div>


        </>
    )



}