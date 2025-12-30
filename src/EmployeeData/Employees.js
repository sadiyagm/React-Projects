import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Employees() {
  //1.hooks
  let x = [""];
  if (window.localStorage.getItem("details") == null) {
    window.localStorage.setItem("details", JSON.stringify([]));
  }

  const [details, setDetails] = useState(
    JSON.parse(window.localStorage.getItem("details"))
  );
  console.log(details);

  const navigate = useNavigate();
  let employees = [
    //     {
    //     empno:1,
    //     name:'Angila',
    //     fullName:'Angilia Martin',
    //     mobile:8765342,
    //     address:'Mumbai',
    //     DOJ:'21-03-2020'
    // },{
    //     empno:2,
    //     name:'Max',
    //     fullName:'Max George',
    //     mobile:897412563,
    //     address:'Bangalore',
    //     DOJ:'18-12-2015'
    // },{
    //     empno:3,
    //     name:'Vinay',
    //     fullName:'Vinay Verma',
    //     mobile:8547623145,
    //     address:'Delhi',
    //     DOJ:'18-07-2016'
    // },
  ];

  //2.fun def
  const addemp = () => {
    navigate(`/addemployees`);
    // window.location.href="/addemployees"
  };

  const viewEmp = (empno) => {
    // window.location.href=`/Viewdetails/${index}`
    let selectedEmp = details.filter((emp, index) => emp.empno == empno);
    console.log(selectedEmp);
    navigate(`/Viewdetails/${empno}`);
  };

  const callupdate=(empno)=>{
    navigate(`update/${empno}`);
  }
  //3.return
  return (
    <>
      <div className="container h-100 a_emp mt-2  ">
        <h1 className="offset-5">Employees</h1>
        <div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">id</th>
                <th scope="col">Names</th>
                <th scope="col text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {details.map((cb, idx, arr) => {
                return (
                  <tr key={idx}>
                    <th scope="row">{cb.empno}</th>
                    <td>{cb.ename}</td>
                    <td>
                      <button  className="btn btn-primary"  onClick={() => {    viewEmp(cb.empno);  }} >   View </button>
                      <button className="btn btn-primary  m-2" onClick={()=>{callupdate(idx)}}>Update</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <button       className="btn btn-primary"       onClick={() => {         addemp();       }}     >
            Add Employee
          </button>
        

        </div>
      </div>
    </>
  );
}
