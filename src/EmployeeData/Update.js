import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function Update() {
    //1.hooks
    const params=useParams()
    const data=JSON.parse(window.localStorage.getItem('details'))
    const newdetails= data.find((data,idx)=>idx==params.id)
    const[selected,setselected]=useState(newdetails)
    const navigate=useNavigate()

   

    //2.func defi
   

    const changeempno=(e)=>{
        setselected({...selected,
            empno:e.target.value})
    }
    const changeename=(e)=>{
        setselected({...selected,
            ename:e.target.value})
    }
    const changefname=(e)=>{
        setselected({...selected,
            fname:e.target.value})
    }
    const changemob=(e)=>{
        setselected({...selected,
            mob:e.target.value})
    }
    const changeaddress=(e)=>{
        setselected({...selected,
            address:e.target.value})
    }
    const changedoj=(e)=>{
        setselected({...selected,
            doj:e.target.value})
    }
    const changeyrofexp=(e)=>{
        setselected({...selected,
            yrsofexp:e.target.value})
    }

    const updatechanges=()=>{
        console.log('in update blocl')
        const finaldata =data.splice(params.id,1,selected);
        console.log(data)
        window.localStorage.setItem('details',JSON.stringify(data))
        navigate(`/`)




    }
    //3.return
  return (
    <div className="container a_container offset-1">
      <header className="btn  btn-outline-danger offset-2 a_header m-3 ">Update Details</header>
      <div>
      <input className="a_input mb-2 mt-3 enum" type="text" name="empno" placeholder={''} value={selected.empno} onChange={(e)=>{changeempno(e)}}  ></input>
        <input className="a_input mb-2  ename" type="text" name="ename" placeholder='Employee Name'value={selected.ename} onChange={(e)=>{changeename(e)}}></input>
        <input className="a_input mb-2 fname" type="text" name="fname" placeholder='Employee Fullname' value={selected.fname} onChange={(e)=>{changefname(e)}}></input>
        <input className="a_input mb-2 mobile" type="text"  name="mob" placeholder='Mobile number' value={selected.mob} onChange={(e)=>{changemob(e)}}></input>
        <input className="a_input mb-2 address" type="text"  name="address" placeholder='Address' value={selected.address}onChange={(e)=>{changeaddress(e)}}></input>
      <input className="a_input mb-2 doj" type="date"  name="doj" id="textinput" placeholder='Date of Joining'value={selected.doj} onChange={(e)=>{changedoj(e)}} /> 
        <input className="a_input mb-2" type="number" name="yrsofexp" placeholder='Years of exp'value={selected.yrsofexp} onChange={(e)=>{changeyrofexp(e)}}></input>
        <button className='btn btn-primary a_button offset-2' onClick={()=>{updatechanges()}}>UpdateChanges</button>

      </div>

      
     

    </div>
    
  )
}
