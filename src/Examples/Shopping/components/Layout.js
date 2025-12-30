
import Main from '../components/Main'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

export default function Layout(){
    return(
        <>
           <div className='main'>
           <Header/>
       
        <Outlet/>
       
       {/* <Main/> */}



        </div>
        </>
    )
}