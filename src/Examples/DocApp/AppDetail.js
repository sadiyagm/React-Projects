import { useState } from "react"

export default function AppDetail() {
    //1.hooks
    const [details, setdetails] = useState({ name: '', cause: '', time: '', emer: false })
    const [finaldetails, setfinaldetails] = useState([])
    const [disablebtn,setdisable]=useState(false)
    //2.funchttps://dummyjson.com/products?limit=100
    const name = (e) => {
        setdetails({
            ...details,
            name: e.target.value
        })
    }
    const condition = (e) => {
        setdetails({
            ...details,
            cause: e.target.value
        })
    }

    const slot = (e) => {

        let x = finaldetails.map((cv) => cv.time).includes(e.target.value)


        if (x == true) {
            alert('time slot is booked, please enter other slot')
            setdisable(true)
        }
        setdetails({
            ...details,
            time: e.target.value
        })
    }

    const priority = () => {
        setdetails({
            ...details,
            emer: true
        })
    }
    const submitbtn = () => {
        setfinaldetails([
            ...finaldetails,
            details
        ])
        setdetails({
            ...details,
            name: '',
            cause: '',
            time: '',
            emer: false
        })
        console.log(finaldetails)
    }


    //3 return
    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <h1 style={{ "textAlign": "center", color: "blue" }}>
                        Appointment Details</h1>
                </div>
                <div className="row align-items-start"
                    style={{ "paddingTop": "55px" }}
                >

                    <div className="col">
                        <input className="name" type="text" placeholder="Enter name" value={details.name}
                            onChange={name}
                        ></input>
                    </div>
                    <div className="col">
                        <input type="text" placeholder="Patient condition" value={details.cause}
                            onChange={condition}
                        ></input>
                    </div>
                    <div className="col">
                        <select class="form-select" aria-label="Default select example"
                            onChange={slot} value={details.time}
                        >
                            <option selected>Enter time slot</option>
                            <option value="10:00-10:30">10:00-10:30</option>
                            <option value="10:30-11:00">10:30-11:00</option>
                            <option value="11:00-11:30">11:00-11:30</option>
                            <option value="11:30-12:00">11:30-12:00</option>
                            <option value="12:00-12:30">12:00-12:30</option>
                            <option value="12:30-1:00">12:30-1:00</option>
                            <option value="1:00-1:30">1:00-1:30</option>
                            <option value="1:30-2:00">1:30-2:00</option>
                            <option value="2:00-2:30">2:00-2:30</option>
                            <option value="2:30-3:00">2:30-3:00</option>
                            <option value="3:00-3:30">3:00-3:30</option>
                            <option value="3:30-4:00">3:30-4:00</option>
                            <option value="4:00-4:30">4:00-4:30</option>
                            <option value="4:30-5:00">4:30-5:00</option>
                            <option value="5:00-5:30">5:00-5:30</option>
                            <option value="5:30-6:00">5:30-6:00</option>

                        </select>
                    </div>
                    <div className="col" style={{
                        "display": "flex",
                        "gap": "23px"
                    }} >
                        <label style={{}}>Emergency</label>
                        <input type="checkbox" onChange={priority} checked={details.emer}></input>
                    </div>
                </div>
                <div style={{ "textAlign": "center", "paddingBottom": "16px", "paddingTop": "30px" }}>
                    <button className="btn btn-primary" onClick={submitbtn} 
                    > Submit</button>

                </div>
                <br></br>
                <table class="table">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Name</th>
                            <th scope="col">Cause</th>
                            <th scope="col">Time</th>
                            <th scope="col">Emergency</th>

                        </tr>
                    </thead>
                    <tbody>
                        {
                            finaldetails.map((d, idx) => {
                                return <>
                                    <tr>
                                        <th scope="row">{idx + 1}</th>
                                        <td>{d.name}</td>
                                        <td>{d.cause}</td>
                                        <td>{d.time}</td>
                                        <td><input type="checkbox" checked={d.emer}></input></td>

                                    </tr>
                                </>
                            })
                        }


                    </tbody>
                </table>
            </div>
        </>
    )
}