import Header from './components/Header'
import Layout from './components/Layout'
import './portpolio.css'
import Home from './components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Work from './components/Work'
import About from './components/About'
import Skills from './components/Skills'

export default function Portpolio() {
    return (
    
           <BrowserRouter >
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}></Route>
        <Route path="home" element={<Home/>}></Route>
        <Route path="about" element={<About/>}></Route>
        <Route path="skills" element={<Skills/>}></Route>
        <Route path="work" element={<Work/>}></Route>
          
        </Route>
        

        
       </Routes>
    </BrowserRouter>

    )
}