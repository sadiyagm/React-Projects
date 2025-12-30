import React from 'react'
import Home from '../Home'
import ViewDetails from './Employees'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Register from './Register'
import Footer from './Footer'

export default function Layout() {
    let navigate = useNavigate()
    const handleHome = () => {
        navigate("/home")
    }
    const handleDetails = () => {
        navigate("/Employees")
    }
    const handleRegister = () => {
        navigate("/register")
    }
    return (
        <>
            <header>
                <div className='button-box'>
                    <button onClick={handleHome}> Home</button>
                    <button onClick={handleDetails}>  Employees</button>
                    <button onClick={handleRegister}>  Register</button>
                </div>

                {/* <Link to="/">home</Link>
                <Link to="/viewDetails">ViewDetails</Link>

                <Link to="/register">Register</Link> */}


            </header>
            <main className='main'>
                <Outlet />
            </main>
            <div>
                <footer>
                    <Footer />
                </footer>
            </div>

        </>
    )
}
