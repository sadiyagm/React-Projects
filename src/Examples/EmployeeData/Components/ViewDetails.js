

import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

export default function ViewDetails() {
    let id = useParams()
    console.log(id)
    const storedData = JSON.parse(window.localStorage.getItem("empdata")).filter((item) => item.empno == id.id)
    const [data, setData] = useState(storedData)
    const [localData, setLocalData] = useState(JSON.parse(window.localStorage.getItem("empdata")))
    // 
    if (!storedData) {
        window.localStorage.setItem("empdata",  JSON.stringify([]))
    }
    const handlechange = (id, e) => {

        let newData = [...data]
        newData[id][e.target.name] = e.target.value
        setData(newData)
    }
    console.log(data)
    const handleSubmit = () => {
        let updatedrecord = [...localData]
        updatedrecord[id.empno - 1] = data[0]
        setLocalData(updatedrecord)
        window.localStorage.setItem("empdata", JSON.stringify(localData));


    }
    // console.log(localData)


    return (
        <div>
            {
                data && data.map((cv, id) => {
                    return <div key={id}>
                        <label>Ename <input className="viewdetail" name="ename" value={cv.ename || ""} onChange={(e) => handlechange(id, e)}></input></label>
                        <label> Address<input className="viewdetail" name="address" value={cv.address || ''} onChange={(e) => handlechange(id, e)}></input></label>
                        <label> Mobile<input className="viewdetail" name="mobile" value={cv.mobile || ''} onChange={(e) => handlechange(id, e)}></input></label>
                        <label> exp<input className="viewdetail" name="exp" value={cv.exp || ''} onChange={(e) => handlechange(id, e)}></input></label>
                        <label> Dob<input className="viewdetail" name="dob" value={cv.dob || ""} onChange={(e) => handlechange(id, e)}></input></label>



                    </div>
                })
            }
            <button onClick={handleSubmit}>Submit</button>
        </div>
    )
}
