import React, { useState } from 'react'


export default function FindAges() {
 //1.hooks
 const[ages,setages]=useState([]);
 const[totalage,settotalage]=useState([]);
 const[greater,setgreater]=useState();
 const[lowest,setlowest]=useState();


 //2.func defi
 let addage=()=>{
    let age=document.getElementById('age');
    let name=document.getElementById('name');
    let x = {
     name:name.value,
     age:age.value
   }
 console.log('age.value-->',x);
   ages.push(x);
   setages([...ages])
   //console.log('pareseint-->',parseInt(ages));
   console.log(ages)
 }
  
 let findavg=()=>{
     // let a=ages.reduce((ac,cv,idx)=>ac=cv+ac,0)
     let a = ages.map(obj=>parseInt(obj.age))
     let b=a.reduce((ac,cv,idx)=>ac=cv+ac,0)
   
   console.log('age-->',b);
 let avgage= b/a.length
  settotalage(avgage)


   }

   let findgreater=()=>{
    let age= ages.map(obj=>parseInt(obj.age))
    //age.findgreater();
    let max=0;
    for(let i=0;i<age.length;i++){
         //age=[1,2]
         if(age[i]>max){
           max=age[i];
           setgreater(max)
          
         }
      
    }
    let max1= age.sort((a,b)=>a-b)
    let largetelem =max1[max1.length - 1];
    let lowerElem =max1[0];
    setlowest(lowerElem)

    setgreater(largetelem)
   
   }
   
   //3.return
 return (
   <>
   <input type="text" name="age" id="age"></input>
   <input type="text" name="username" id="name"></input>
   <button onClick={()=>{addage()}}>add</button>
   <br></br>
   {
    ages && ages.map((cb)=>
       <h1>{cb.name} {cb.age}</h1>
     )
   }
   
   <button onClick={()=>{findavg()}}>find the avg</button>
  
   
   <button onClick={()=>{findgreater()}}>Find ages</button>
   {
     greater && <h1> Greater age is {greater} and lowest age is {lowest}</h1>
   }
    {
     totalage && <h1>Average is {totalage}</h1>
   }


    </>
    )
}
