import React, { useState } from 'react'


export default function ColorChange() {
 //1.hooks
  //2.func defi
  let a =
            [
             {name: 'x', status: 'inprogress'},
             {name: 'y', status: 'failed'},
             {name: 'Z', status: 'done'}
            ]
let map=new Map()
map.set('inprogress','yellow');
map.set('failed','red');
map.set('done','blue');

//3.return
return (
<>

{
 a.map((cb,idx,arr)=>{
 //  return <h1>{cb.name} is <i style={{color: map.get(cb.status)}}>{cb.status}</i></h1>
   return <>
   {cb.status == 'inprogress' && <h1>{cb.name} is <i style={{color: 'yellow'}}>{cb.status}</i></h1>}
   {cb.status == 'failed' && <h1>{cb.name} is <i style={{color: 'red'}}>{cb.status}</i></h1>}
   {cb.status == 'done' && <h1>{cb.name} is <i style={{color: 'green'}}>{cb.status}</i></h1>}

   
   </>
   
         
   
  
 })
}

</>
)
}
