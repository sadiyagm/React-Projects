import React, { useEffect, useState } from 'react'
import Usefetch from './Usefetch';

export default function Customhooks() {

    
        let [data] =Usefetch('https://jsonplaceholder.typicode.com/todos');
        console.log('data-->',data)
        
 

  return (
    <>
     {
     data&& data.map((cb,id)=>{
        return <h1>{cb.title}</h1>
     })
     
  }
    </>
   
    
  );
}
