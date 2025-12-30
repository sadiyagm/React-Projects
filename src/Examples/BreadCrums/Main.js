import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Products from "./Products";
import Products1 from "./Products1";

export default function  Main(){
    return(
        <div>
            <h1>Products View</h1>
            <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>} ></Route>
            <Route path="/products1/:id" element={<Products1/>}> </Route>
            <Route path="/products" element={<Products/>}></Route>

        </Routes>
        </BrowserRouter>
        </div>
      
    )
}