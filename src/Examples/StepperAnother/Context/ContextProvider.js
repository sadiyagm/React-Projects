
import { useState } from "react"
import MainContext from "./MainContext"
const ContextProvider = ({ children }) => {
    const [stages, setStages] = useState([{ stage: "select campaign settings", flag: false }, { stage: "Create an add Group", flag: false },
    { stage: "Create Ad", flag: false }
    ])
    const [count, setCount] = useState(0)
    const handleNext = () => {
        setCount((prev) => {
            if (prev !== stages.length - 1) {
                return prev + 1
            }
            else {
                return prev
            }

        })
        setStages((prev) => {

            if (count <= stages.length) {
                let x = [...prev]
                x[count] = { ...x[count], flag: true }
                return x
            }

        })
    }
    const handlePrev = () => {
        setCount((prevCount) => {
            const prevIndex = prevCount > 0 ? prevCount - 1 : prevCount;

            setStages(prevStages => {
                const newStages = [...prevStages];
                newStages[prevCount] = { ...newStages[prevCount], flag: false };
                // Note: you might want to clear `flag` on prevIndex rather than prevCount,
                // depending on what “prev” means in your flow.
                return newStages;
            });

            return prevIndex;
        })

    }
    return (

        <MainContext.Provider value={{ stages, setStages, count, setCount, handleNext, handlePrev }}>
            {children}
        </MainContext.Provider>
    )
}

export default ContextProvider