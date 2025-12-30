import { useState } from 'react'
import './app.css'
import data from './constants/data.json'

const Questions = ({ data }) => {
    const [id, setid] = useState(0);
    // const [msg, setmsg] = useState('')
    const [flag, setflag] = useState()
    const [completed, setcompleted] = useState(false);
    const [count, setCount] = useState(0);
    const [answers, setAnswers] = useState([])

    if (id == data.length && !completed) {
        setcompleted(true)
    }


    const handlecheck = (e, index) => {
        setflag(index)

        const currentque = data[id];
        const answer = currentque.answerOptions[index].iscorrect
        setid(id + 1)
        const num=currentque.answerOptions.filter((data,id)=>{
            if(data.iscorrect){
             return  currentque.answerOptions[id].a
            }
            
        }
         );
         console.log(num[0].a)
        //  const finalAnswer=currentque.answerOptions[num].a



        setAnswers([...answers, { num: id, question: data[id].question, result: answer,ans:num[0].a}])
        // if (id == data.length - 1) {
        //     setcompleted(true)

        // }
        if (answer == true) {
            setCount(count + 1)
        }

        setflag()
        // if (answer) {            

        //     if(id!=data.length-1){
        //         setid(id + 1)
        //         setmsg('')
        //     }

        // }
        // else {
        //     setmsg("incorrect answer")
        // }
        console.log(answers)

    }
    const handleretry = () => {
        setcompleted(false)
        setid(0)
        setCount(0)
        setAnswers([])
    }

    if (!completed) {
        return (

            <div className='s_main'>
                <span>{data[id]?.question}</span>
                <span className='options-main'>{data[id]?.answerOptions.map((op, index) => {
                    return <div className='options'>

                        <input type="radio" onChange={(e) => { handlecheck(e, index) }} checked={index == flag} ></input>
                        <label >{op.a}</label>
                    </div>
                })}</span>
                {/* {msg && msg} */}

            </div>


        )
    }
    else {



        return (
            <>
                <div className='finalResult'>
                    <h3>You have answered {count} out of {data.length} questions</h3>
                    <button className="btn btn-danger" onClick={handleretry}>Click here to retry</button>
                    {answers.map((data, id) => {
                        return <>
                            <span className={` ${data.result ? "green" : "red"}`}>Q{data.num + 1}. {data.question}</span>
                            <p>Answer:{data.ans}</p>
                        </>
                    })}
                 
                </div>
            </>



        )

    }




}
// console.log(data)

export default function QuizMain() {

    return (
        <>
            <h1>World Quiz</h1>
            <Questions data={data} />
        </>
    )
}