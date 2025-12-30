import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '../Shopping/shop.css'
import Header from './components/Header'
import Layout from './components/Layout'
import Main from './components/Main'
import Cart from './components/Cart'

export default function Shop() {

    


    return (
        <>
         <BrowserRouter>
         <Routes>
            <Route path="/" element={<Layout/>}>
             <Route index element={<Main/>}></Route>
             <Route path="/main" element={<Main/>}></Route>
             <Route path="cart" element={<Cart/>}></Route>
            </Route>
         </Routes>
          
         </BrowserRouter>
        </>
    )
}

