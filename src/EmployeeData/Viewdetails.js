import React from "react";
import FullName from "../Examples/FullName";
import { useNavigate, useParams } from "react-router-dom";

export default function Viewdetails() {
  //1.hooks
  const navigate = useNavigate();
  const params = useParams();
  //2.fun def
  const callhome = () => {
    navigate(`/`);
  };

  const details = JSON.parse(window.localStorage.getItem("details"));
  console.log(details);
  const comdetail = details.find((detail, index) => detail.empno == params.id);

  console.log(comdetail);

  //3.return
  return (
    <div className="container text-center">
      <div class="row ">
        <div class="col">
          <button  className="btn btn-primary m-4"  onClick={() => {    callhome();  }}>  Home</button>
        </div>
      </div>

    <div className="container a_container offset-11">
      <header className="btn  btn-outline-danger offset-2 a_header m-3 ">Employee Details</header>
      <form className="a_form "> 

      <input className="a_input mb-2 mt-3 enum" type="text" name="empno" value={comdetail.empno} ></input>
        <input className="a_input mb-2  ename" type="text" name="ename" value={comdetail.ename} ></input>
        <input className="a_input mb-2 fname" type="text" name="fname" value={comdetail.fname}></input>
        <input className="a_input mb-2 mobile" type="text"  name="mob" value={comdetail.mob}></input>
        <input className="a_input mb-2 address" type="text"  name="address" value={comdetail.address}></input>
      <input className="a_input mb-2 doj" type="date"  name="date" id="textinput" value={comdetail.doj} />
        <input className="a_input mb-2" type="number" name="yrsofexp" value={comdetail.yrsofexp}></input>

      </form>

    </div>
    
    </div>
  );
}
