import React, { useState } from 'react'
import Calander from './Calander'
import { useNavigate } from 'react-router-dom';

export default function Addemployees() {
    //1.hooks
    const [data,setData]=useState(JSON.parse(window.localStorage.getItem('details'))||[])
  // const naviagte = useNavigate();
    //2.fun def
    

    const submitForm=(e)=>{
      e.preventDefault()
        let newEmp = Object.fromEntries(new FormData(e.target).entries());
        console.log(newEmp)
      //  window.localStorage.setItem('details',JSON.stringify(newEmp))
      // let alldetails= JSON.parse(window.localStorage.getItem('details'))
      data.push(newEmp);
       window.localStorage.setItem('details',JSON.stringify(data))
      // naviagte(`/`);

    


    }

    //3.return
  return (
    <>
    <div className="container a_container offset-11">
      <header className="btn  btn-outline-danger offset-2 a_header m-3 ">Employee Details</header>
      <form className="a_form " onSubmit={(e)=>{submitForm(e)}}> 

      <input className="a_input mb-2 mt-3 enum" type="text" name="empno" placeholder='Employee Num'  ></input>
        <input className="a_input mb-2  ename" type="text" name="ename" placeholder='Employee Name' ></input>
        <input className="a_input mb-2 fname" type="text" name="fname" placeholder='Employee Fullname'></input>
        <input className="a_input mb-2 mobile" type="text"  name="mob" placeholder='Mobile number'></input>
        <input className="a_input mb-2 address" type="text"  name="address" placeholder='Address'></input>
      <input className="a_input mb-2 doj" type="date"  name="doj" id="textinput" placeholder='Date of Joining' /> 
        <input className="a_input mb-2" type="number" name="yrsofexp" placeholder='Years of exp'></input>
        <button className='btn btn-primary a_button offset-2'>Submit</button>

      </form>

    </div>
    
    </>
  )
}
