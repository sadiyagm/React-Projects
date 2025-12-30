import React, { useState } from 'react'

export default function RomanToInterger() {
    //1.1 hooks
    const[value,setValue]=useState('');
    const[num,setnum]=useState('');

let obj={
    I:1,
    II:2,
    III:3,
    IV:4, //---
    V:5,
    VI:6,
    VII:7,
    VIII:8,
    IX:9, //---
    X:10,
    L:50,
    C:100,
    D:500,
    M:1000
}
    //2.1 fun def
// DXXVI    
    let capturenum=(e)=>{
        let x =e.target.value
        setValue (x)
  // console.log(value.split(''))
    
    }
    let sum=0
    let diff=0
   //for(let x in obj){
     for(let i =value.length-1;i>=0;i--){
   

      
      //  if(obj[value[i]]<obj[value[i+1]])
       //if(obj[value[i+1]]>obj[value[i]])
      if(obj[value[i]]>obj[value[i+1]])
       {
           //sum=sum-obj[value[i]]
           sum=sum-obj[value[i]]
          


          console.log('sumAft--',sum)


          
        }
        else{
          sum=sum+obj[value[i]]
        }
        
         
       
     }
     console.log(sum)



  

    //3.1 return
  return (
 <>
   <input type="text" placeholder='enter the value' onChange={(e)=>{capturenum(e)}}></input>
   <h1>{num }</h1>
 </>
)
}
