import React, { useState } from 'react'


export default function Todolist() {
    //1.hooks
    const [enteredList, setlisetenteredListst] = useState([]);
    const [addedList, setaddedList] = useState([]);
    const [completedItems, setcompletedItems] = useState([]);
    //2.fun defi
  
    let addItems = () => {
      addedList.push(enteredList);
      setaddedList([...addedList]);
     
    };
    let onselect = (e,idx) => {
      debugger;
      console.log(e);
      if (e.target.checked) {
        const itemChecked = addedList.splice(idx, 1); //REMOVES THE ITEM  
        //itemchecked has removed items
        setaddedList([...addedList]); //UPDATES UISNG SPREAD
        setcompletedItems([
          ...completedItems,itemChecked]);
      }
  
      // completedItems.push(x.value)
      //setcompletedItems([...completedItems]);
      //console.log('completedItems-->',completedItems)
    };
    let onenter = (e) => {
      setlisetenteredListst(e.target.value);
    };
  
    //3.return
    return (
      <>
        <div>
          <table className="table table-stripped">
            <thead>
              <tr>
                <th>To-Do</th>
                <th>completed</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  {addedList.map((cb, idx) => {
                    return (
                      <>
                        <input className="form-check-input " type="checkBox"name="flexRadioDefault" onChange={(e) => {onselect(e, idx); }}/>
                        <label key={idx} className="form-check-label eventname">{cb}</label>
                        <br></br>
                      </>
                    );
                  })}
                </td>
                <td>
                  {completedItems.map((cb, idx) => {
                    return (
                      <>
                        <div  id="completedList">
                          <input className="form-check-input" type="checkBox" checked={true} name="flexRadioDefault"/>
                          <label key={idx} className="form-check-label eventname">{cb}</label>
                        </div>
                      </>
                    );
                  })}
                </td>
              </tr>
            </tbody>
          </table>
  
          <br></br>
          <input
            className="mt-4 p-1 m-3"onChange={(e) => {onenter(e);}}></input>
            <button className="btn btn-primary center btn-sm p-1 mt-3 m-3" onClick={() => addItems()}>
          Add Items
        </button>
        
        </div>
      </>
    );
  }
  