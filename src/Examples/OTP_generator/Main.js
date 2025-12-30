import { useEffect, useState } from "react"
import './app.css'
import OTPpage from "./OTPpage"


const EnteryDetails = () => {
    const [inputValue, setInputValue] = useState('')
    const [recievedflag,setrecievedFlag]=useState(false)

  
    const callsetinput = (e) => {
        setInputValue(e.target.value);

    }
    
    const callsubmit=(e)=>{
     e.preventDefault();
     const regex=/[^0-9]/g;
     if(inputValue.length<10 ||regex.test(inputValue)){
        console.log('Invalid Phone number')
    }
    else{
        setrecievedFlag(true)
      
    }

    }
    return (
        <div>
          {recievedflag?<OTPpage num={inputValue}/>:  <form className="s_formmain" onSubmit={callsubmit}>
            <input type="text" placeholder="Enter your mob number" value={inputValue}
                onChange={callsetinput}
            ></input>
             <button>Submit</button>
            </form>}
           
           
        </div>
    )
}
export default function Main() {
    return (
        <div>
            <EnteryDetails />
          
          
        </div>
    )
}