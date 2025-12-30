import React, { useState } from 'react'
import './app.css'
import Customhooks from './CustomHooks'

export default function ToDoList() {
    const { inputValue, lists, setLists, handleInput, handleAddtask, handleCompleted, handleDelete, handleEnter } = Customhooks()
 
    const onEdit=(id)=>{
         const editableList = [...lists]
       
         editableList[id].Edit = !editableList[id].Edit
        setLists(editableList)
    }
    const handleEdit = (id) => {
       onEdit(id)
    }
    const handleEditChange = (id, e,idx) => {
        const x = [...lists]
        x[idx].value=e.target.value
        // const updatedLists = lists.map((item) =>
        //     item.id === id ? { ...item, value: e.target.value } : item
        // );
        // setLists(updatedLists);
        setLists(x)
        console.log(lists)

    }
    const handleeditkeydown = (e,id) => {
    
        if (e.key === "Enter") {
           onEdit(id)

        }
    }
    return (
        <div className='maintodo'>
            <h1>Editable To Do List</h1>
            <div className='inputfield'>
                <input type="text" value={inputValue} onChange={handleInput} onKeyDown={handleEnter}></input>
                <button onClick={handleAddtask}>Add Task</button>
            </div>
            <div className='Listsname'>
                {
                    lists?.map((cv, id) => {
                        return <ul key={id} className='lists'>
                            <li>
                                {
                                    !cv.Edit ? <span style={{ textDecoration: cv.completed ? "line-through" : "none" }}> {cv.value}

                                    </span> : <input type="text" value={cv.value} onChange={(e) => handleEditChange(cv.id, e,id)}
                                        onKeyDown={(e) => handleeditkeydown(e,id)}
                                    />
                                }

                                <button className='butns' onClick={(e) => { handleCompleted(e, id) }}>completed</button>
                                <button onClick={() => handleEdit(id)}>Edit</button>
                                <button className='butns' onClick={() => handleDelete(cv.id)}>Delete</button>

                            </li>

                        </ul>
                    })
                }

            </div>

        </div>
    )
}
