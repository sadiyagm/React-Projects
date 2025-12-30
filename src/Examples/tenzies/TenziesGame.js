import React, { useEffect, useState } from 'react'
import './app.css'

let data = [
    { value: 1, flag: true },
    { value: 2, flag: true },
    { value: 3, flag: true },
    { value: 4, flag: true },
    { value: 5, flag: true },
    { value: 6, flag: true },
    { value: 7, flag: true },
    { value: 8, flag: true },
    { value: 9, flag: true },
    { value: 10, flag: true }

]
export default function TenziesGames() {
    //1.state


    const [count, setcount] = useState(0)
    const [selectcolor, setcolor] = useState(false)
    const [values, setvalues] = useState(data)




    const rolldice = () => {
        values.forEach((cv) => {
            if (cv.flag) {
                cv.value = createRandomnum()
            }
        })
        setvalues([...values])


        //   let val = values.map((cv)=>{
        //      cv.value=createRandomnum()
        //      return cv
        //   })
        //   setvalues(val)
        setcount(count + 1)

    }


    const createRandomnum = () => {
        const x = Math.floor(Math.random() * 6 + 1)
        return x
    }

    const checkIfWinner = () => {

        let res = values.every(cv => !cv.flag && cv.value == values[0].value)
        res && console.log('winner')


    }


    const selectnum = (idx) => {
        let clickedBox = values[idx]
        clickedBox.flag = !clickedBox.flag
        console.log(values)
        checkIfWinner()
        setvalues([...values])
    }


    //2.func
    //3.return
    return <>
        <div className='container rowmain mt-3 '>
            <div className='divmain'>
                <div className="col-sm-6 mb-3 mb-lg-3">
                    <div className="card cardmain">
                        <div className="card-body cardbody">
                            <h1 className="card-title cardtitle"><bold>TENZIES</bold></h1>
                            <p className="card-text m-3">Roll until all dice are the same. Click each die to freeze it at its current value between rolls..</p>

                            <div className='rollbutton1'>
                                {
                                    values.map((cv, idx) => {
                                        return <button className={`innerbutton ${!cv.flag ? "freeze" : ""}`} id="colorbtn"
                                            onClick={() => { selectnum(idx) }}>{cv.value}</button>

                                    })
                                }


                            </div>
                            <div className=''>
                                <h5>Total Rolls:{count}</h5>
                            </div>
                            <div className='button'>

                                <button className="btn btn-primary " onClick={rolldice}>Roll</button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </>
}