import { useState } from "react"


export default function Folder({ value }) {
    const [expand, setexpand] = useState(false)
 
    if(value.isfolder){
        return (
            <div>
                <button className="btn btn-warning" onClick={() => { setexpand(!expand) }} >{value.name}</button>
                <br></br>
                <div style={{ display: expand ? "block" : "none" ,paddingLeft:"25px"}}>
                    {
                        value.items.map((cv) => {
                            return <Folder key = {cv.name} value={cv}/> 
                        })
                    }
                </div>
            </div>
        )

    }
    else{
       return  <div>{value.name}</div>
    }
   
}