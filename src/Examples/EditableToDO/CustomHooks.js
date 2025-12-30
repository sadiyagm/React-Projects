import { useState } from "react"

const Customhooks = () => {
    const [inputValue, setInputValue] = useState('')
    const [lists, setLists] = useState([])
    const handleInput = (e) => {
        setInputValue(e.target.value)
    }
    const handleAddtask = () => {
        setLists((prevList) => {
            return [...prevList, { value: inputValue, completed: false, Edit:false,id: new Date().getTime() }]
        })
        setInputValue('')
    }
    const handleCompleted = (e, id) => {
        let newList = [...lists]

        newList[id].completed = !newList[id].completed
        setLists(newList);
    }
    const handleDelete = (id) => {
        const newList1 = lists.filter((cv) => cv.id !== id)
        setLists(newList1)
    }
    const handleEdit=(id)=>{
 
    }
    const handleEnter = (e) => {
        if (e.key === "Enter") {
            handleAddtask();
        }
    }

    return {inputValue,lists,setLists,handleInput,handleAddtask,handleCompleted,handleEdit,handleDelete,handleEnter}
}

export default Customhooks;