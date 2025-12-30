import React, { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Home from './Home'
import Pagenotfound from './Pagenotfound'

export default function Layout() {
    //1.hooks
    // const[isauthenticated,setauthenticated]=useState(false);
    // let status = window.localStorage.getItem('jwt');
    // setauthenticated(window.localStorage.getItem('jwt'));

  return (
<>
 <BrowserRouter>
    <Routes>
        <Route path="/" element={<Login/>}></Route>
        {
        

              window.localStorage.getItem('jwt')!==null?<Route path="/home" element={<Home/>}></Route>
              : <Route path="/pagenotfound" element={<Pagenotfound/>}></Route>

                
            
            
        
        }
       
    </Routes>
 </BrowserRouter>
</>
)
}
