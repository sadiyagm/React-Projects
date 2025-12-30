import { Navigate, useNavigate } from "react-router-dom"
import About from "./About"
import Skills from "./Skills"
import Work from "./Work"
import { useState } from "react"


export default function Home() {
    //1hooks
    let navigate = useNavigate()
    const[flag,setflag ]=useState('false')
    //2.func
    const view = () => {
        setflag(true)
        navigate('/work')
    }

    //3.return


    return (

        <>
            <div className=" text-center middle ">
                <div className="row">
                    <div className="col-2 icons-main m-3">
                        <p><a className="link-offset-1 link1"
                            href="https://www.linkedin.com/in/hanzla-sibghat-369883219/">LinkedIN
                            <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" height="30" width="30" xmlns="http://www.w3.org/2000/svg"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path></svg>
                        </a></p>
                        <p><a className="link-offset-1 link2" href="https://github.com/sadiyagm/">Git-Hub
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-github" viewBox="0 0 16 16">
                                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                            </svg>
                        </a></p>
                        <a href="ht<tps://github.com/sadiyagm"></a>
                    </div>
                    <div className="col-6 column-3 offset-2">
                        <p>  Hi, my name is</p>
                        <h1 className='font-bold fs-1'>Hanzla Sibghat </h1>
                        <h2 className='font-bold fs-2'>I'm a Full Stack Developer.</h2>
                        <p>I’m a full-stack developer specializing in building (and occasionally designing)exceptional<br></br> digital experiences. Currently, I’m focused on building responsive full-stack web applications.</p>

                    </div>

                </div>
            </div>
            <div className='view-main'>
                <div className='col-2'>

                </div>

                <div className='col-6 view1'>
                    <button className={`view-work arrowdown no-border ${flag?"svg-view":""}`} onClick={view}>
                        View Work
                        {/* <svg className="    " xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-right" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                        </svg> */}
                        {/* {
                            flag && <ion-icon name={`arrow-forward-outline${flag?"arrow-down-outline":""}`}></ion-icon> 
                        } */}
                        {/* <ion-icon name="arrow-down-outline"></ion-icon> */}
                       
                        </button>
                </div>
            </div>
            <br></br>
            <br></br>
            <br></br>
            <About />
            <Skills />
            <Work />
        </>
    )
}