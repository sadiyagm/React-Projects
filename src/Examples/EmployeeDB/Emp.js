import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '../EmployeeDB/emp.css'
import AddEmployee from './components/Addemp'
import Layout from './components/Layout'
export default function Emp() {

    //1.hooks
    //2,func
   
    //3,return
    return (
        <>
           <BrowserRouter>
             <Routes>
                <Route path="/" element={<Layout/>}></Route>
                <Route path="/addemp" element={<AddEmployee/>}></Route>
             </Routes>
           </BrowserRouter>
        </>
    )
}