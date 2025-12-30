import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Employees() {
    const storedData = JSON.parse(window.localStorage.getItem("empdata"))

    const [data, setData] = useState(storedData)
    if (!storedData) {
        window.localStorage.setItem("empdata", JSON.stringify([]))
    }  // <ul>
                //
    let navigate = useNavigate()
    const handleView = (empno) => {
        navigate(`/viewDetails/${empno}`)
    }
    const handleDelete = (empno) => {
        const updatedData = data.filter((item) => item.empno != empno)
        setData(updatedData)
        window.localStorage.setItem("empdata", JSON.stringify(updatedData))
    }
    return (
        <div style={{ gap: "26px", "alignItems": "end" }}>
            {
                data.map((cv, id) => {
                    return < div key={id} style={{
                        display: "flex",
                        gap: "31px", "alignItems": "end"
                    }}>

                        <label >Employee No </label>
                        <label style={{ border: "none", width: "20px", cursor: "none" }}>{cv.empno}</label>
                        <label>Employee Name  </label>
                        <label style={{ border: "none", width: "100px" }}>{cv.ename}</label>


                        <button onClick={() => { handleView(cv.empno) }}>ViewDetails</button>
                        <button onClick={() => handleDelete(cv.empno)}>Delete</button>

                    </div>
                })
            }


        </div >
    )

}
