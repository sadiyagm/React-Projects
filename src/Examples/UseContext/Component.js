import React, { createContext, useContext } from 'react'
import { createContextdata } from './SampleTesting'
import UseProvider from './UseProvider'
import { MyContext } from './MyContext'


export default function Component() {
    const { handleChange, handleSubmit, msg, info } = useContext(MyContext)
    // console.log(data)
    return (
        <>
            <div>
                <input type="text" name="username" placeholder="enterusername" value={info.username} onChange={handleChange} ></input>
                <input type="text" name="pwd" placeholder="enterPwd" value={info.pwd} onChange={handleChange}></input>
                <button onClick={handleSubmit} >Submit</button>
            </div>
            <div>
                <p>{msg}</p>
            </div>

        </>
    )
}
