import { useState } from "react"
import '../Task-Manager/task.css'



export default function TaskManager() {
    //1.hooks

    const [task, setTask] = useState(false)
    const [listdata, setlistdata] = useState({ name: '', category: '', priorityflag: false, updateflag: false })
    const [listofTasks, setlistoftasks] = useState([])
    const [filters, setfilters] = useState({ filter: '', sort: '' });
    const filteredTasks = listofTasks.filter((t) => filters.filter ? t.category == filters.filter : true)
    
    //2.func

    const Taskname = (e) => {
        // settaskName(e.target.value)
        setlistdata({
            ...listdata,
            name: e.target.value
        })

    }
    const categoryname = (e) => {
        // setcategory(e.target.value)
        setlistdata({
            ...listdata,
            category: e.target.value
        })
    }


    const isPriority = (e) => {
        console.log(e)
        //setpriority(true)
        setlistdata({
            ...listdata,
            priorityflag: true
        })
    }
    const addTask = () => {

        setTask(true)

        setlistoftasks([...listofTasks, listdata])

        setlistdata({
            name: '',
            category: '',
            priorityflag: false,
            updateflag: false
        })

    }

    const deleteTask = (index) => {
        let x = listofTasks.splice(index, 1)
        //   console.log(x)
        setlistoftasks([...listofTasks])
        // console.log(listofTasks)
    }


    const editTask = (index) => {
        let editedTaskname = listofTasks[index]
        // settaskName(editedTaskname)
        setlistdata({
            ...editedTaskname,
            updateflag: true,
            index: index
        })




    }

    const callsave = () => {

        listofTasks[listdata.index] = listdata   ///
        setlistdata([...listofTasks])
        setlistdata({
            name: '',
            category: '',
            priorityflag: false,
            updateflag: false
        })

    }

    const cancelbtn = () => {
        setlistdata({
            name: '',
            category: '',
            priorityflag: false,
            updateflag: false
        })
    }



    const clickcheck = (index) => {

        // let data=    listofTasks[index]
        setlistdata({
            index: index
        })

        console.log(listdata)

    }

    const deletespecfic = () => {
        let d = listdata.index
        console.log(d)
        listofTasks.splice(d, 1)
        setlistoftasks([...listofTasks])


    }
    const deleteAll = () => {

        // 
        let x = window.confirm('do yu wan to delete')
        if (x == true) {
            let len = listofTasks.length
            listofTasks.splice(0, len)
            setlistoftasks([...listofTasks])
            setTask(false)
        }


    }

    const filterby = (e) => {
        console.log(e.target.value)

        setfilters({
            ...filters,
            filter: e.target.value,

        })
    }

    //3.return
    return (
        <div className="s_main" style={{


        }}>
            <div className="container text-center s_container" style={{
                padding: "79px"
            }}>
                <div className="row align-items-center">
                    <div className="col">
                        <h1>Welcome to Tasklear</h1>
                    </div>
                </div>

                <div className="row align-items-center">
                    <div className="col">
                        <h5>Manage tasks on the go!</h5>
                    </div>
                </div>

                <div className="row align-items-center" style={{ padding: "35px" }}>
                    <div className="col" style={{ "display": "flex", "justify-content": "center" }}>
                        <div className="card  s_cardmain" style={{
                            // height: "30rem",
                            width: "63rem",
                            backgroundColor: "#0b2342",
                            "font-size": "small"
                        }}>
                            <div className="card-body" style={{ display: "grid", padding: "55px" }}>
                                <div className="row align-items-center" style={{
                                    "display": "inline-flex"
                                }}>
                                    <div className="col">
                                        <input className="s_col1 taskname" value={listdata.name} placeholder="Enter a new Task.."
                                            onChange={Taskname}
                                            style={{
                                                height: "43px",
                                                width: "279px",
                                                "border-radius": "12px",
                                                "font-size": "small"
                                            }}
                                        ></input>
                                    </div>
                                    <div className="col">
                                        <select id="pet-select" className="s_col2" value={listdata.category}
                                            style={{
                                                width: "170px",
                                                height: "35px",
                                                "border-radius": "11px",
                                                background: "blue",
                                                color: "white"
                                            }}
                                            onChange={categoryname}
                                        >
                                            <option value="">--choose category--</option>
                                            <option value="chores">chores</option>
                                            <option value="Household">Household</option>
                                            <option value="Work">Work</option>
                                            <option value="Casual">Casual</option>
                                            <option value="Learning">Learning</option>
                                            <option value="Health Care">Health Care</option>
                                        </select>
                                    </div>
                                    <div className="col" style={{
                                        display: "contents",
                                        display: "flex",
                                        "justify-content": "space-between"
                                    }}>
                                        <label for="scales">High Priority?</label>
                                        <input type="checkbox" checked={listdata.priorityflag}
                                            onClick={isPriority}>
                                        </input>


                                    </div>
                                    <div className="col">
                                        <button className="brn btn-primary"
                                            onClick={addTask}
                                            style={{
                                                background: "blue",
                                                color: "white",
                                                "border-radius": "11px",
                                                height: "34px",
                                                width: "104px",
                                                "fontSize": "small"

                                            }}
                                        >Add new Task</button>
                                    </div>



                                    {
                                        listdata.updateflag ? (<div className="col">
                                            <button className="btn " style={{ background: "rgb(60, 74, 226)", font: "unset" }}
                                                onClick={callsave}>save</button>
                                        </div>) : (
                                            <div className="col">
                                                <button className={`btn ${"display"}`} style={{ background: "rgb(60, 74, 226)", font: "unset" }}
                                                    onClick={callsave}>save</button>
                                            </div>
                                        )
                                    }

                                    {
                                        listdata.updateflag ? (<div className="col" >
                                            <button className="btn" onClick={cancelbtn}
                                                style={{ background: "#1d2cd2", font: "unset" }}>Cancel</button>
                                        </div>) : (<div className="col" >
                                            <button className={`btn ${"display"}`} onClick={cancelbtn}
                                                style={{ background: "#1d2cd2", font: "unset" }}>Cancel</button>
                                        </div>)
                                    }


                                </div>

                                <div
                                    className="row align-items-center">

                                    <div
                                        //  className="col"
                                        className={`col ${filteredTasks.length > 0 ? "display" : ""}`}

                                        style={{ padding: "31px" }}>
                                        <h3>Nothing Yet</h3>
                                    </div>
                                </div>
                                <div
                                    className={`row align-items-cente ${filteredTasks.length > 0 ? "" : "display"}`}
                                    // className="row align-items-center" 
                                    style={{ "padding-bottom": "31px" }} >
                                    <div className="col" >
                                        <select id="pet-select" className="s_col2"
                                            onChange={filterby}
                                            style={{
                                                width: "124px",
                                                height: "35px",
                                                "borderRadius": "11px",
                                                background: "blue",
                                                color: "white"
                                            }}>
                                            <option value="">--Filter By--</option>
                                            <option value="">All Tasks</option>
                                            <option value="chores">chores</option>
                                            <option value="Household">Household</option>
                                            <option value="Work">Work</option>
                                            <option value="Casual">Casual</option>
                                            <option value="Learning">Learning</option>
                                            <option value="Health Care">Health Care</option>
                                            <option value="Unauthorized">Unauthorized</option>

                                        </select>
                                    </div>
                                    <div className="col">
                                        <select id="pet-select" className="s_col2" style={{
                                            width: "124px",
                                            height: "35px",
                                            "border-radius": "11px",
                                            background: "blue",
                                            color: "white",
                                            display: "flex"
                                        }}>
                                            <option value="">--Sort By--</option>
                                            <option value="">Recently added</option>
                                            <option value="dog">Priority</option>
                                            <option value="dog">Last edited</option>


                                        </select>

                                    </div>
                                    <div className="col">
                                        <button className="btn btn-success" style={{
                                            "border-radius": "12px"
                                            , "font-size": "small"
                                        }}
                                        >Hide Completed</button>
                                    </div>
                                </div>

                                {
                                    filteredTasks.map((cv, idx) => {
                                        return <>
                                            <div
                                                // className="row align-items-center"
                                                className={`row align-items-center ${filteredTasks.length > 0 ? "" : "display"}`}
                                                style={{
                                                    "border-right-style": "outset",
                                                    " border-bottom-syle": "outset",
                                                    "background-color": "lightblue",
                                                    "border-radius": "16px",
                                                    height: "61px",


                                                }}
                                            >
                                                <div style={{ display: "flex", }}>
                                                    <div className="col" >
                                                        <input type="checkbox"
                                                            onClick={() => { clickcheck(idx) }}
                                                        ></input>
                                                    </div>
                                                    <div className="col" style={{ overflow: "scroll" }}>
                                                        <input value={cv.name}></input>
                                                    </div>

                                                    {
                                                        (filteredTasks[idx].priorityflag == 'True') ?
                                                            (<div
                                                                className="col">
                                                                <img className=""
                                                                    style={{
                                                                        width: "20px",
                                                                        height: "20px",
                                                                        filter: "invert(0.1)"
                                                                    }}

                                                                    src="http://localhost:3001/priority.png" ></img>
                                                            </div>) :
                                                            <div
                                                                className={`col ${"display"}`}>
                                                                <img className=""
                                                                    style={{
                                                                        width: "20px",
                                                                        height: "20px",
                                                                        filter: "invert(0.1)"
                                                                    }}

                                                                    src="http://localhost:3001/priority.png" ></img>
                                                            </div>
                                                    }

                                                    {/* <div 
                                                        className="col">
                                                        <img className=""
                                                        style={{width:"20px",
                                                            height:"20px",
                                                            filter:"invert(0.1)"
                                                        }}

                                                        src="http://localhost:3001/priority.png" ></img>
                                                    </div> */}


                                                    {/* <div className="col">
                                                        <img className=""
                                                        style={{width:"20px",
                                                            height:"20px",
                                                            filter:"invert(0.1)"
                                                        }}

                                                        src="http://localhost:3000/priority.png" ></img>
                                                    </div> */}

                                                    <div className="col">
                                                        <button className="btn btn-link" onClick={() => { editTask(idx) }}>
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="black" className="bi bi-pencil-square" viewBox="0 0 16 16">
                                                                <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                                                                <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z" />
                                                            </svg>
                                                        </button>

                                                    </div>
                                                    <div className="col">
                                                        <button className="btn btn-link" onClick={() => { deleteTask(idx) }}>
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="black" className="bi bi-trash-fill" viewBox="0 0 16 16">
                                                                <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0" />
                                                            </svg>
                                                        </button>

                                                    </div>
                                                </div>
                                            </div>


                                        </>
                                    })
                                }
                                {/* <div 
                                // className="row align-items-center"
                                className ={`row align-items-center ${!task?"display":""}`}
                                    style={{
                                        "border-right-style": "outset",
                                        " border-bottom-syle": "outset",
                                        "background-color": "lightblue",
                                        "border-radius": "16px",
                                        height: "61px",


                                    }}
                                >
                                    <div  style={{ display: "flex", }}>
                                        <div class="col" >
                                            <input type="checkbox"></input>
                                        </div>
                                        <div class="col" style={{ overflow: "scroll"}}>
                                            <input value={taskname}></input>
                                        </div>

                                        <div class="col">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="black" class="bi bi-pencil-square" viewBox="0 0 16 16">
                                                <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                                                <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z" />
                                            </svg>
                                        </div>
                                        <div class="col">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="black" class="bi bi-trash-fill" viewBox="0 0 16 16">
                                                <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0" />
                                            </svg>
                                        </div>
                                    </div>
                                </div> */}

                                <div
                                    className={`row align-items-center ${filteredTasks.length > 0 ? "" : "display"}`}
                                    // className="row align-items-center" 
                                    style={{ "padding-top": "20px" }}>
                                    <div className="col" style={{
                                        display: "flex",
                                        "justifyContent": "center", gap: "40px", font: "small"
                                    }}>
                                        <button className="btn btn-danger" style={{ "font-size": "small" }}
                                            onClick={deletespecfic}
                                        >
                                            Delete Completed</button>

                                        <button className="btn btn-danger" style={{ "font-size": "small" }}
                                            onClick={deleteAll}>
                                            Delete All</button>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}