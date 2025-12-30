import { useEffect, useRef, useState } from "react";

const useThrottle = (value,delay ) => {
    //initialize state :creta a state to hold  the throttled value using usestate
    //track last execution Time using useref to keep the track of last time the function was executed
    //useEffect for throttling -setup a timer to handle a logic ,inside timer,check the time lapsed since last execution ,
    //if elapsed timme is > or equal to the specfic delay ,update the throttle value and last execu time
    //calculate the remaining time for next exec 
    //return cleanup func to return the time
    //return the throttle value from hook

    const [throttledValue,setthrottledValue]=useState(value);
    const lastexec= useRef(Date.now());
    useEffect(()=>{
        const handler=setTimeout(()=>{
            const now= Date.now();
            const Timeelapsed=now-lastexec.current;
            if(Timeelapsed>=delay){
                setthrottledValue(value);
                lastexec.current=now;
            }
        },delay-(Date.now()-lastexec.current))

        return()=>{
            clearTimeout(handler)
        }
    },[delay,value])
   
    return throttledValue;
}
export default useThrottle;