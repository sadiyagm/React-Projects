import { useEffect, useState } from "react";
import '../Autocomplete/app.css'
import Detail from "./Detail";
import { Link, useNavigate } from "react-router-dom";

export default function Autocomplete() {
    //1.hooks
    const [searchinput, setsearchinput] = useState('')
    const [data, setdata] = useState([])
    const navigate = useNavigate()
    //2.func
    //https://dummyjson.com/recipes/search?q=Mango

    const fecthdata = async () => {
        const data = await fetch(`https://dummyjson.com/recipes/search?q=${searchinput}`);
        const finaldata = await data.json()
        setdata(finaldata.recipes);
    }
    const callinputvalue = (e) => {
        setsearchinput(e.target.value)
    }



    const viewdetail = (cv) => {
        navigate('/detail', { state: { cv } })
    }

    useEffect(() => { fecthdata() }, [searchinput])
    //3.return

    return (
        <>
            <div className="s_main1">
                <label>Search</label>
                <input className="m-2 text-center" type="text" placeholder="Enter your Recipe Search" value={searchinput} onChange={callinputvalue}></input>
                <div>
                    {data.map((cv, id) => {
                        return <span key={id} className="s_main">
                            <div>
                                <span className="s_id">{cv.id} </span>
                            </div>
                            <div>
                                <img className="" src={cv.image} alt={cv.name}></img>
                                <h4>{cv.name}</h4>
                                {/* <Detail ing={cv.ingredients} inst={cv.instructions}/> */}
                                {/* <a href="google.com">more</a> */}
                                <button onClick={() => { viewdetail(cv) }}></button>
                            </div>
                        </span>

                    })}
                </div>
            </div >
        </>
    )
}