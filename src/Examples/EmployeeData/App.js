import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./style.css";
import Home from "./Home";
import Layout from "./Components/Layout";
import Register from "./Components/Register";
import Employees from "./Components/Employees";
import ViewDetails from "./Components/ViewDetails";

export default function App() {
    return (



        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />} >
                    <Route path="/home" element={<Home />} > </Route>
                    <Route path="/Employees" element={<Employees />}></Route>
                    <Route path="/register" element={<Register />}></Route>
                     <Route path="/viewDetails/:empno" element={<ViewDetails />}></Route>
                </Route>

            </Routes>
        </BrowserRouter>
    );
}
