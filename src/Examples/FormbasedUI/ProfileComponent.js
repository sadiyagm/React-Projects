
import { useEffect, useState } from 'react'
import '../FormbasedUI/app.css'
export default function ProfileComponent({ data, setdata, error }) {
    //1.hooks
    const { name, age, email } = data
    const { nameE, ageE, emailE } = error

    //2.func




    const enterdetails = (e) => {
        setdata((prevstate) => ({
            ...prevstate,
            [e.target.name]: e.target.value
        }))
    }




    //3.return
    return (
        <div className="s_profileMain" >
            <form className='s_form'>
                <div className='s_Profiledetails'>
                    {nameE && <span>{nameE}</span>}
                    <input className="" type="text" placeholder='Enter Name' name="name" onChange={enterdetails}
                        value={name}
                    ></input>
                    
                    <input type="text" placeholder='enter Age' name="age" onChange={enterdetails}
                        value={age}

                    ></input>
                    {ageE && <span>{ageE}</span>}

                    <input type="text" placeholder='enter Email' name="email" onChange={enterdetails}
                        value={email}
                    ></input>
                    {emailE && <span>{emailE}</span>}




                </div>
            </form>

          
        </div>
    )
}