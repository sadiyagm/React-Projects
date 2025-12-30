import { Outlet } from "react-router-dom";
import Header from "./Header";
import Main from "./Home";
import Home from "./Home";


export default function Layout() {
    return (
        <>
            <header><Header /></header>
           
            <main>
            <Outlet />
            </main>
            

        </>
    )


}