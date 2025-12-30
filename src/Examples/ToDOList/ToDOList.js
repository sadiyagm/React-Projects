import { useState } from 'react'
import './app.css'

export default function ToDoList() {
    const [input, setInput] = useState('')
    const [values, setValues] = useState([]);
    const Addbtn = () => {

        setValues( 
           [...values, { listName: input, flag: false }]
        )
        // console.log(values)
        setInput('')
        console.log(values.map((cv) => {
            return cv
        }))
    }
    const callinput = (e) => {
        setInput(e.target.value)
    }

    const calldelete = (id) => {
        values.splice(id, 1)
        setValues([...values ])
    }
    const callcheck=(id)=>{
        values[id].flag= !values[id].flag
        console.log(values)
    setValues([...values])
    }

    return (
        <>
            <div>
                <h1>To Do List</h1>
                <div>
                    <input type="text" onChange={(e) => callinput(e)} value={input}></input>
                    <button onClick={Addbtn}>Add</button>
                </div>
                <div className='main'>
                    {
                        values && values.map((cv,id) => {
                            return <div key={id} className='s_show'>
                               
                                    <input className="m-2"  type="checkbox" onClick={()=>{callcheck(id)}}></input>
                                    <label style={{ "textDecoration": cv.flag ? "line-through" : "none" }}>{cv.listName}</label>
                                    <button className='m-2' onClick={() => { calldelete(id) }}>Delete</button>
                              

                            </div>
                        })
                    }
                </div>
            </div>
        </>
    )
}