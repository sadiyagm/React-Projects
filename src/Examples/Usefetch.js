import React, { useEffect, useState } from 'react'

export default function Usefetch(url) {
    const[data,setData]=useState([]);

    useEffect(()=>{
        fetch(url,{})
    .then((res)=>{return res.json()})
    .then((data)=>{
        console.log(data)
        setData(data);
     })
    .catch((err)=>{console.log(err)});
    },[url])
    

return [data];
}
