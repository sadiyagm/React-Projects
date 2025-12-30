
import { useState } from 'react'
import './app.css'
import './icons/chevron-down.svg'
import './icons/chevron-up.svg'

const data = [{ name: 'Javasript Basics', detail: "Learn varaibales functions and loops", flag: false },
{ name: "React.js Overview", detail: "Understand Hooks", flag: false },
{ name: "Node.js", detail: "Basics of server-Side development", flag: false }, {
    name: "Full-Stack Development", detail:
        "Build Full-stack apps from React and Node.js", flag: false
}]
const Accordion_page = () => {
    //hooks
    const [items, setItems] = useState(data)
    const calldetails = (id) => {
        items[id].flag = !items[id].flag
        setItems([...items])
    }
    return (
        <>
            <div className='s_main'>
                {
                    items.map((cv, id) => {
                        return <>
                            <div key={id} className='s_accordion'>
                                <button className='btn' onClick={() => { calldetails(id) }}>{cv.name}
                                    {cv.flag ? <svg xmlns="http://www.w3.org/2000/svg"
                                        width="20" height="16"
                                        fill="currentColor" className={`bi ${cv.flag ? "bi-chevron-down" : "bi-chevron-up"}`} viewBox="0 0 16 16">
                                        <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                                    </svg> : <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-up" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd" d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z" />
                                    </svg>}
                                </button>
                                <div className="s_detail"
                                    style={{ display: cv.flag ? "block" : "none" }}
                                >
                                    {
                                        cv.flag &&
                                        <p>{cv.detail}</p>
                                    }
                                </div>
                                {/* <h5>{cv.name}</h5> */}

                                {/* <svg xmlns="http://www.w3.org/2000/svg" 
                                onClick={() => { calldetails(id) }} width="20" height="16" 
                                fill="currentColor" className={`bi ${cv.flag?"bi-chevron-down":"bi-chevron-up"}`} viewBox="0 0 16 16">
                                    <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                                </svg> */}


                            </div>

                        </>

                    })

                }

            </div>
        </>
    )
}


export default function Accordion() {
    return (
        <>
            <Accordion_page />
        </>
    )
}