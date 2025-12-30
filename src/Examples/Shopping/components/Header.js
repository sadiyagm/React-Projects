import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";


export default function Header() {
    //1hooks
    let x =JSON.parse(window.localStorage.getItem('clickedItems'))
 
    
    const[length,setlength]=useState(x.length)
   
    let navigate = useNavigate()
    //2.func
    const addtocart = () => {
        navigate('/cart')
    }
    //3.return
    useEffect(()=>{
        setlength(x.length)
    })
    
 
  
    return (
        <>
            <div className='container-fluid border-danger container-main'>

                <div className='border-danger border-main'>

                    <div className='home-main'>
                        <a className='home' href="/">Home</a>

                    </div>
                    <div className='cart-main'>
                        <button className="btn btn-link bouncemain" onClick={addtocart}>
                         
                                       <div className={`${(length==0)?"notbounce":"bounce"}`}>
                                {/* {`${cv.length==0?"":"bounce"}`} */}
                                     <p className="bounceinner">{length}</p>
                                    </div>
                           
                           {/* <div className="bounce">
                            <p className="bounceinner">2</p>
                           </div> */}

                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="black" class="bi bi-cart-fill" viewBox="0 0 16 16">
                                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
                            </svg >
                        </button>
                    </div>

                </div>
                <div>

                </div>

            </div>
        </>
    )
}