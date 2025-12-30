import { useState } from 'react'
import './app.css'


const GridPattern = () => {
    const [data, setdata] = useState([{ name: "box1", flag: false }, { name: "box2", flag: false },
    { name: "box3", flag: false }, { name: "box4", flag: false }, { name: "box5", flag: false }, { name: "box6", flag: false },
    { name: "box7", flag: false }, { name: "box8", flag: false }]
    )

    const [num, setnum] = useState([])
    const changecolor = (e) => {
        data[e.target.id - 1].flag = !data[e.target.id - 1].flag
        setdata([...data])
        setnum([...num, e.target.id - 1])

    }

    let uncolor = async () => {
        // for (let i = 0; i < num.length; i++) {

        //     function execute(i){
        //         setTimeout(() => {
        //             data[num[i]].flag = false
        //             setdata([...data])
        //         }, i * 200);
        //     }
        //     execute(i)
        // }
        const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
        for (let i = 0; i < num.length; i++) {
                    data[num[i]].flag = false;
                    setdata([...data]);
                    console.log(data);
                    await sleep(200); // Wait 200ms before the next iteration
                }


        
        }

        if (data.every(data => data.flag)) {
            uncolor()
        }

        return (
            <>
                <div className='s_main'>
                    <div className='s_row1'>
                        <div className='s_box1' id="1" onClick={changecolor}
                            style={{ background: data[0].flag ? "green" : "none" }}
                        ></div>
                        <div className='s_box2' id="2" onClick={changecolor}
                            style={{ background: data[1].flag ? "green" : "none" }}></div>
                        <div className='s_box3' id="3" onClick={changecolor}
                            style={{ background: data[2].flag ? "green" : "none" }}
                        ></div>
                    </div>
                    <div className='s_row2'>
                        <div className='s_box1' id="4" onClick={changecolor}
                            style={{ background: data[3].flag ? "green" : "none" }}></div>

                        <div className='s_box3' id="5" onClick={changecolor}
                            style={{ background: data[4].flag ? "green" : "none" }}></div>
                    </div>
                    <div className='s_row3'>
                        <div className='s_box1' id="6" onClick={changecolor}
                            style={{ background: data[5].flag ? "green" : "none" }}></div>
                        <div className='s_box2' id="7" onClick={changecolor}
                            style={{ background: data[6].flag ? "green" : "none" }}></div>
                        <div className='s_box3' id="8" onClick={changecolor}
                            style={{ background: data[7].flag ? "green" : "none" }}></div>
                    </div>
                </div >
            </>
        )
    }
    export default function GirdLight() {
        return (
            <>
                <GridPattern />
            </>
        )
    }