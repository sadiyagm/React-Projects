import React, { useState, useRef, useEffect, createContext, useReducer, useMemo, useCallback, useContext } from "react";
import "./style.css"
import { BrowserRouter, Link, Route, Routes, useMatch } from "react-router-dom";

import data from "./data.json"

export default function Advance() {
    const [tasks, setTasks] = useState({
        todo: [{ id: 1, name: "task-1", "category": "todo" }],
        progress: [{ id: 2, name: "task-2", "category": "progress" }],
        completed: [{ id: 3, name: "task-3", "category": "completed" }]
    })




    const [editingTask, setEditingTask] = useState()

    const categories = useMemo(() => {
        return Object.keys(tasks)
    }, [tasks])


    const TaskList = ({ name, children }) => {
        return <div className="categories">
            <p>{name}</p>
            <div className="tasksList">
                {children}

            </div>

            <div>
                <button >Add Cards</button>
            </div>

        </div>
    }



    const TaskCard = ({ task, setAsEditing }) => {
        return (
            <>
                <ul>
                    {
                        <li>
                            {task.name}
                            <button onClick={() => setAsEditing(task)}>Edit</button>
                        </li>
                    }

                </ul>
            </>
        )
    }

    const addNewTaskHandler = (payload) => {

        setTasks(prev => {
            const newState = { ...prev };
            newState[payload.category] = [...newState[payload.category], payload];
            return newState;
        });
    }
    const editTaskHandler = () => {

    }

    const AddTaskForm = ({ mode, editedTask, addNewForm }) => {
        const [options, setOptions] = useState([{ label: "sleect the option", value: "select the option" }, { label: "todo", value: "todo" }, { label: "progress", value: "progress" },
        { label: "completed", value: "completed" }])
        const titleRef = useRef();
        const optionRef = useRef();

        const handleSubmit = (e) => {
            const idx = new Date().getTime()
            e.preventDefault()
            if (mode == "add") {
                const payload = {
                    id: idx,
                    name: titleRef.current.value,
                    category: optionRef.current.value
                }
                addNewForm(payload)

            }
            if (mode == "edit") {
                if (editingTask) {
                    let x = tasks[editingTask.category].filter(itm => itm.id !== editingTask.id)
                    let newPayload = { id: editingTask.id, name: titleRef.current.value, category: optionRef.current.value }
                    setEditingTask(newPayload)
                    setTasks((prev) => {
                        let updatedTask = { ...prev }
                        updatedTask[editedTask.category] = x
                        updatedTask[newPayload.category] = [...updatedTask[newPayload.category], newPayload]
                        return updatedTask
                    })

                    setEditingTask()

                }


            }
        }
        return (
            <div>
                <form onSubmit={handleSubmit}>
                    <input type="text" defaultValue={editedTask?.name || ""} placeholder="Add Task" ref={titleRef}></input>
                    <select defaultValue={editedTask?.category} ref={optionRef}>
                        {
                            options.map((op, id) => {
                                return <option key={id} value={op.value}>{op.label}</option>
                            })
                        }

                    </select>
                    <button type="submit">{mode == "add" ? "Add Task" : "Edit Task"}</button>
                </form>
            </div>

        )
    }
    // console.log(tasks)
    return (
        <>
            {/* {editingTask?.name || "-"} */}
            <AddTaskForm mode={editingTask ? "edit" : "add"} editedTask={editingTask} addNewForm={addNewTaskHandler} />
            <div className="listparent" style={{ margin: "10px" }}>
                {
                    categories.map((category, index) =>
                        <TaskList key={index} name={category}>
                            {
                                tasks[category].map((task, id) => {
                                    return <div key={task.id}>
                                        <TaskCard task={task} setAsEditing={setEditingTask} />
                                    </div>
                                })
                            }
                        </TaskList >)
                }

            </div >

        </>
    )
}
