
import { useState } from 'react'
import { data } from './data.js'

export default function CheckBoxes() {
    //1.hooks
    const [checked, setchecked] = useState({})
    //2.func
  

    const Showdata = ({ data1}) => {
      
        const callcheck = (e, cv) => {
            // setchecked({ ...checked, [cv.id]: e.target.checked })
            setchecked((prev)=>{
                const newstate = {...prev,[cv.id]:e.target.checked}
                const updateChildren =(cv)=>{
                    cv.children?.forEach((child) => {
                        newstate[child.id]=e.target.checked
                        child.children && updateChildren(child)
                    });
                    }
            
                    updateChildren(cv)

                return newstate
            })
            console.log(checked)    
          
           
        }
        return (
            <>
                {
                    data1.map((cv, id) => (

                        <div key={id} className='m-2'>
                            <input type="checkbox" checked={checked[cv.id]||false} onChange={(e) => { callcheck(e, cv) }} ></input>
                            <span className='m-1 p-0'>{cv.name}</span>
                            <div className='m-2'>
                                {cv.children && <Showdata data1={cv.children} />}

                            </div>
                        </div>


                    ))
                }
            </>
        )
    }



    //3.retrun
   
    return (
        <>
            <Showdata data1={data} checked={checked} setcheck={setchecked} />
        </>
    )



}