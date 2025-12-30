import React, { useCallback, useEffect, useState } from "react";
import "./app.css";
import { QuizData } from "./Data.js";

export default function QuizGame() {
  const [count, setcount] = useState(0);
  const quiz = QuizData[count];
  const[msg,setmsg]=useState('')
  const [isStart, setStart] = useState(false);
  //const[question,setquestion]=useState()
  const[loading,setloading]=useState(true)

  //fun

  const onStartQuiz = () => {
    setStart(true);
    setloading(false)
  };
  const selectans = (e) => {
    console.log(e.target.value);
    if (parseInt(e.target.value) == quiz.answer) {
  setmsg("CORRECT ANSWER!!");
  
    setTimeout(()=>{
    setmsg('')
    },2000)
  
      
      setTimeout(() => {
      // setmsg('')  
        setcount(count + 1);
      }, 5000);
     

    } 
    else {
      setmsg("WRONG ANSWER,Choose Correct answer");
      // setmsg('')
    }
  };

  //3.return
  return (
    <div className="container mt-3 ml-35">
      <div className="header mt-4">
        <h1>Quiz Game</h1>
      </div>

      <div>
        {
          loading &&
          <button className="btn btn-primary button" onClick={onStartQuiz}>
          Start Quiz
        </button>
        }
        
      </div>

      <div>
        {/* if quiz? show : no questions */}
        {isStart && 
        (quiz ? (
          <>
            <p className="question">{quiz.question}</p>
            <div>
            {quiz.options.map((cv, idx) => {
              return (
                <>
                  <input
                    className="form-check-input options "
                    value={idx + 1}
                    type="radio"
                    name="flexRadioDefault"
                    onChange={(e) => {
                      selectans(e);
                    }}
                  />
                  <label
                    key={idx} for="html"
                    className="form-check-label eventname options"
                  >
                    {cv}
                  </label>
                </>
              );
            })}

            </div>          
          </>
        ):<p>no questions</p>)
        
        }

<p>{msg}</p>
      </div>
    </div>
  );
}
