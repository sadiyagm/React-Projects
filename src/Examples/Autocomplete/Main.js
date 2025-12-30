import { BrowserRouter, Routes, Route } from "react-router-dom";
import Autocomplete from "./Autocomplete";
import Detail from "./Detail";

export default function Main() {
    return (
        <>            <BrowserRouter>
            <Routes>
                <Route path="/" element={<Autocomplete />}></Route>
                <Route path="/detail" element={<Detail />}></Route>
            </Routes>
        </BrowserRouter>
        </>
    )
}