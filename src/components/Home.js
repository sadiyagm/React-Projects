import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
    //1.hooks
    //2.fun def
    const cleardetails=()=>{
    window.localStorage.removeItem('jwt');

    }
  return (
    <>
        <Link to="/" onClick={()=>{
            cleardetails()
        }}>Logout</Link>


    </>
  )
}
