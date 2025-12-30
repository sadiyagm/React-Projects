import { use, useState } from 'react'
import './app.css'

const ChipsInput = () => {
    const [values1, setValues] = useState([])
    const [inputText, setInputText] = useState('');

    const handleKey = (e) => {
        if (e.key === "Enter") {
            setValues([...values1, inputText])
            // setValues(prevValues => [...prevValues, inputText]);

            setInputText('')


        }

    }
    const callDelete = (id) => {
        console.log(id)
        let x = values1.splice(id, 1)
        setValues([...values1])
        //    setValues(prevValues => prevValues.filter((_, index) => index !== id));

    }
    const x = (e) => {
        setInputText(e.target.value)
    }


    return (
        <div className='m_main'>
            <input className="s_input" value={inputText} type="text" onChange={(e) => { x(e) }} onKeyDown={handleKey}></input>
            <br>
            </br>
            <div className='chip_main'>
                {
                    values1 && values1.map((cv, id) => {
                        return <div key={id} className='s_chip'>
                            {cv + ' '}
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="red" className="bi bi-x-lg" viewBox="0 0 16 16"
                                onClick={() => { callDelete(id) }}
                            >
                                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                            </svg>
                        </div>

                    })
                }


            </div>





        </div>

    )
}

export default function Chips() {
    return (
        <>
            <h1>Chips Input</h1>
            <ChipsInput />

        </>
    )
}