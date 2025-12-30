import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function Register() {
    // let oldData = 
    const [empData, setEmpData] = useState(JSON.parse(window.localStorage.getItem("empdata")) || []);
    const [data, setData] = useState({});

    const handleSubmit = (e) => {

        //  e.preventDefault();
        //  const updatedData =
        setEmpData([...empData, data]);
        // console.log(e.target.value)
        setData({})

    };
    useEffect(() => {
        window.localStorage.setItem("empdata", JSON.stringify(empData));

    }, [empData])

    const handleInput = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });

    };
    console.log(data)
    return (
        <div className="formain">

            <input
                type="text"
                name="empno"
                placeholder="empno"
                onChange={handleInput}
                value={data.empno || ""}
            ></input>
            <input
                type="text"
                name="ename"
                placeholder="ename"
                value={data.ename || ""}

                onChange={handleInput}
            ></input>
            <input
                type="text"
                name="mobile"
                placeholder="mobile"
                value={data.mobile || ""}

                onChange={handleInput}
            ></input>
            <input
                type="text"
                name="address"
                placeholder="address"
                value={data.address || ""}

                onChange={handleInput}
            ></input>
            <input
                type="number"
                name="exp"
                placeholder="exp"
                value={data.exp || ""}
                onChange={handleInput}
            ></input>
            <input
                type="date"
                name="dob"
                placeholder="dob"
                value={data.dob || ""}
                onChange={handleInput}
            ></input>
            <button onClick={(e) => handleSubmit(e)}>Submit</button>
        </div>
    );


}
