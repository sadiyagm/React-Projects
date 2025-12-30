import { useEffect, useRef, useState } from "react"


const OTPpage = ({ num }) => {
    const [otp, setotp] = useState(new Array(4).fill(""))
    const inputref = useRef([])
    console.log(inputref);
    //["","","",""]

    useEffect(() => {
        inputref.current[0]?.focus()
    }, [])


    const handlechange = (e, id) => {
        if (isNaN(e.target.value)) {
            return; //if its not a number do nothing
        }
        let newvalue=e.target.value.trim()
        otp[id] = newvalue.slice(-1) //if multiple numbers are entered to take last num

        // const newarr = [...otp]
        // newarr[id] = newvalue.slice(-1)//substr(0,1) //if multiple numbers are entered to take last num
        // setotp(newarr)
        setotp([...otp])
        newvalue && inputref.current[id + 1]?.focus() //to move it to next box
    }


    const handleKeyDown = (e, id) => {
        // 
        if ( !e.target.value && e.key == "Backspace") {//if value is not there only then i want to move to prev bpx
        
          inputref.current[id-1]?.focus() //
        }
        if(e.key==="Arrowleft"){
            inputref.current[id - 1]?.focus()
        }
        if(e.key==="Arrowright"){
            inputref.current[id + 1]?.focus()

        }
    }
    return (
        <div className="p-3">
            <h4>Enter a OTP recieved to {num}</h4>
            <div>
                {
                    otp.map((cv, id) => {
                        return <input key={id} className="m-3 s_input"
                            type="text"
                            value={otp[id]}
                            ref={(input) => (inputref.current[id] = input)}
                            onChange={(e) => handlechange(e, id)}
                            onKeyDown={(e) => { handleKeyDown(e, id) }}
                        
                        >

                        </input>
                    })
                }
            </div>
        </div>
    )
}

export default OTPpage;