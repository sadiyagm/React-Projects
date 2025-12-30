import { useState } from "react"
import { MyContext } from "./MyContext"
const UseProvider = ({ children }) => {
    const [info, setInfo] = useState({ username: "", pwd: "" })
    const [msg, setMsg] = useState("")
    const handleChange = (e) => {
        setInfo((prev) => {
            return { ...prev, [e.target.name]: e.target.value }
        })
    }
    const handleSubmit = () => {
        if (!info.username || !info.pwd) {
            setMsg("Please enter the username and password")
        }
        else {
            setMsg(`Welcome ${info.username}`)
        }
    }

    return (
        <MyContext.Provider value={{ handleChange, handleSubmit, msg, info }}>
            {children}
        </MyContext.Provider>
    )
}

export default UseProvider