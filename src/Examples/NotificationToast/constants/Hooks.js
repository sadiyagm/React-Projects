import { useState } from "react"

const Hooks = () => {
 const [show, setShow] = useState(false);
    const [data, setdata] = useState([])

    const handleclose = (id) => {
        setdata(prevData => prevData.filter(item => item.id !== id));
       


    }
    const handleToast = (message,color) => {
        const id = new Date().getTime()
        setdata([...data, { id: id, color: color, message: message }])


        setTimeout(() => {
            handleclose(id)

        }, 5000);


    }
    return {handleclose,handleToast,data}

}

export default Hooks;