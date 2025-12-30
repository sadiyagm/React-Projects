import React, { useEffect, useState } from 'react'
import '../EmployeeData/calander.css'
export default function Calander() {
  
    //1.
const [month,setmonth]=useState('');
const[litag,setlitag]=useState('');
    //2.
   
    const currentDate= document.querySelector('.current-data');
    const days=document.querySelector('.days');
    let date = new Date;
    let currYear = date.getFullYear();
    let currMonth = date.getMonth();
    const  months=["Janurary","February","March","April","May",
        "Jun","Jul","Aug","sep","Oct","Nov","Dec"
    ]
    let lastdateofmonth = new Date(currYear,currMonth+1,0).getDate();
   
  let finalcurrMonth = months[currMonth];

  useEffect(()=>{
    const renderCalander=()=>{
        // currentDate.innerText= `${currMonth} ${currYear}` ;
     let litag=""
     for(let i=1;i<=lastdateofmonth;i++){
        litag+=`<li>${i}</li>`
        // days.innerHTML=litag;
        
     }
    
    }
   
    renderCalander(); 
  },[])
  const left=()=>{
    setmonth(finalcurrMonth-1)
}
 const right=()=>{
    
 setmonth(finalcurrMonth+1)
 console.log(month)
      
    }

    
 
    
    

    //3.
  return (

    <>

       <div className='wrapper'>
        <header>
            <p className='current-data'>{month} {currYear}</p>
            <div className='icons'>
            <button className="material-icons" onClick={()=>{left()}}>chevron_left</button>
            <button className="material-icons" onClick={()=>{right()}}>chevron_right</button>

            </div>
        </header>
       
        <div className='calander'>
            <ul className='weeks mr-2'>
                <li>Sun</li>
                <li>Mon</li>
                <li>Tue</li>
                <li>Wed</li>
                <li>Thu</li>
                <li>Fri</li>
                <li>Sat</li>
            </ul>
            <ul className='days'>
                
            
                {/* <li>29</li>
                <li>30</li>
                <li>31</li>
                <li>1</li>
                <li>2</li>
                <li>3</li>
                <li>4</li>
                <li>5</li>
                <li>6</li>
                <li>7</li>
                <li>8</li>
                <li>9</li>
                <li>10</li>
                <li>11</li>
                <li>12</li>
                <li>13</li>
                <li>14</li>
                <li>15</li>
                <li>16</li>
                <li>17</li>
                <li>18</li>
                <li>19</li>
                <li>20</li>
                <li>21</li>
                <li>22</li>
                <li>23</li>
                <li>24</li>
                <li>25</li>
                <li>26</li>
                <li>27</li>
                <li>28</li>
                <li>29</li>
                <li>30</li>
                <li>31</li>
                <li>1</li> */}
            </ul>
        </div>
    
        
       </div>
    </>
  )
}
