import React, { useState } from 'react'

export default function PoundsToKg() {
   //1.hooks
   const [pound, setPound] = useState([]);
   const [kilogram, setkilogram] = useState([]);
   const [value, setValue] = useState([]);
 
   //2.fun defi
 
   const handleKiloSet = (e) => {
     const kilo =  parseFloat (e.target.value);
     setkilogram(kilo);
     let conVal = kilo * 2.20462;
     setPound(conVal);
 
   };
 
   const handlePoundSet = (e) => {
     const pound1 = parseFloat(e.target.value);
     setPound(pound1);
     let conVal = pound1 * 0.453592;
     setkilogram(conVal);
   };
 
  
 
   //3.return
   return (
     <>
       <div>
         <div>
           <input type="number" name="currenyValue"  placeholder="Enter the Pound"  value={pound}  id="pound"
             className="m-3" onChange={handlePoundSet} />
          { /*<button onClick={() => { poundToKg() }}>
             show converted rate
           </button>*/}
         </div>
         <div>
           <input type="number" name="currenyValue " placeholder="Enter the Kg" className="m-3" value={kilogram}
             onChange={handleKiloSet}></input>
           {/*<button onClick={() => {kgToPound()}} >
             show converted rate
           </button>*/}
         </div>
       </div>
 
       <br></br>
     </>
   );
 
}
