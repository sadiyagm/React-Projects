import { useContext, useEffect, useRef } from "react"
import MainContext from "./Context/MainContext"

const Stepper = () => {
    const { stages, setStages, count, setCount, handleNext, handlePrev } = useContext(MainContext)
    const progressLineWidth = (100 / (stages.length - 1)) * count
    return (
        <>
            <div className="main">
                <div className="parent">
                    <div style={{ display: "flex" }}>
                        {
                            stages.map((data, id) => {
                                return <div className="children">

                                    <div className="Idetfier"
                                        style={{ backgroundColor: data.flag ? "royalblue" : "grey" }}
                                    > {!data.flag ? id + 1 : <div className="done">d</div>}</div>
                                    {
                                        count === id ? <div className="marginLine"
                                            style={{ width: `${progressLineWidth - 5}%` }}
                                        > </div> : ""
                                    }
                                    <h4>{data.stage}</h4>

                                    {/* <div className="marginLine"> </div> */}

                                </div>
                            })

                        }
                    </div>


                    <div>
                        <button onClick={handlePrev}>Prev</button>
                        <button onClick={handleNext}>Next</button>

                    </div>
                </div>


            </div>
        </>
    )

}


export default Stepper

