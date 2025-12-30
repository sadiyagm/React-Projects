import { useNavigate } from "react-router-dom";
import Addemp from '../components/Addemp'
import { useState } from "react";


export default function Layout() {
    const [detail, setdetail] = useState({ fname: '', lname: '', email: '', link: '', phone: '', address: '', date: '' })
    const [emp, setemp] = useState([])
    const [showemp, setshow] = useState({})

    const callfname = (e) => {
        setdetail({ ...detail, fname: e.target.value })
    }
    const calllname = (e) => {
        setdetail({ ...detail, lname: e.target.value })
    }
    const callemail = (e) => {
        setdetail({ ...detail, email: e.target.value })
    }
    const callphone = (e) => {
        setdetail({ ...detail, phone: e.target.value })
    }
    const calladd = (e) => {
        setdetail({ ...detail, address: e.target.value })
    }
    const calldob = (e) => {
        setdetail({ ...detail, date: e.target.value })
    }
    const calllink = (e) => {
        setdetail({ ...detail, link: e.target.value })
    }
    const submitbtn = () => {
        if (detail.fname == '' || detail.email == '') {
            alert('please enter all details')
        } else {
            setemp([...emp, detail])
            setdetail({ fname: '', lname: '', email: '', phone: '', address: '', date: '' })

        }


    }

    const deletemp = (id) => {
        let x = emp.splice(id, 1)
        //  const newEmp = emp.filter((_, index) => index !== id);
        //       setemp(newEmp);

        setemp([...emp])
        setshow('')
    }

    const opendetails = (id) => {

        let z = emp[id]
        // console.log(z)
        setshow(z);
        console.log(showemp)
    }


    return (
        <>
            <div className=''>
                <div className="s_header pt-3">
                    <h1>Employee DataBase Management</h1>
                    {/* <button className="m-2 s_addbtn" onClick={showmodel}>Add Employee</button> */}
                    <button type="button" class="m-2 s_addbtn" data-bs-toggle="modal" data-bs-target="#exampleModal">
                        Add Employee
                    </button>
                </div>


                <div className='row s_row m-5'>
                    {/* <div className='col-6 s_col1'> */}
                    <table class="table s_table">
                        <thead>
                            <tr>
                                <th scope="col">Employee List</th>

                            </tr>
                        </thead>
                        <tbody class="table-group-divider">
                            {
                                emp.map((cv, id) => {
                                    return <tr key={id} className="s_tr">
                                        <div>

                                            <button className="btn btn-link m-2" onClick={() => { opendetails(id) }}>
                                                {/* <input className="s_input"value= {cv.fname}></input> */}
                                                <span>{cv.fname}</span>

                                            </button>
                                            <button className="btn" style={{ "background": "red" }}
                                                onClick={() => { deletemp(id) }}
                                            >X</button>

                                        </div>

                                    </tr>
                                })
                            }


                        </tbody>
                    </table>
                    {/* </div> */}
                    <div className='col-6'>
                        <table class="table s_table">
                            <thead className='s_thead'>

                                <th scope="col">Employee List</th>
                                {
                                    showemp && <tr className="s_tr1">
                                        <p><img className="s_img" src={showemp.link}></img></p>
                                        <p> {showemp.fname}{showemp.lname}
                                        </p>
                                        <p> {showemp.email}</p>
                                        <p> {showemp.phone}</p>
                                        <p>{showemp.date}</p>

                                    </tr>


                                }


                            </thead>
                        </table>
                    </div>
                </div>

                {/* <!-- Modal --> */}
                <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div class="modal-dialog">
                        {/* <form onSubmit={submitbtn}> */}
                        <div class="modal-content">
                            <div class="modal-header">
                                <h1 class="modal-title fs-5" id="exampleModalLabel">Add new Employee</h1>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">

                                <div className="s_modal">

                                    <input className="fname" value={detail.fname} type="text" placeholder="firstname" onChange={callfname}></input>
                                    <input className="s_lastname lname" value={detail.lname} type="text" placeholder="Lastname" onChange={calllname}></input>

                                </div>
                                <div className="s_block2 pt-2">
                                    <input className="s_lastname  email m-1" value={detail.email} type="text" placeholder="emailid" onChange={callemail}></input>
                                    <input className="s_lastname phno m-1" value={detail.link} type="text" placeholder="link" onChange={calllink}></input>

                                    <input className="s_lastname phno m-1" value={detail.phone} type="text" placeholder="phonenum" onChange={callphone}></input>
                                    <input className="s_lastname add m-1" value={detail.address} type="text" placeholder="address" onChange={calladd}></input>
                                    <input className="s_lastname dob m-1" value={detail.date} type="date" placeholder="dob" onChange={calldob}></input>


                                </div>


                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                <button type="button" class="btn btn-primary" data-bs-dismiss="modal" onClick={submitbtn}>Submit</button>
                            </div>
                            {/* </form> */}
                        </div>
                    </div>
                </div>



            </div >
        </>
    )
}