import React, { useEffect, useState } from 'react'
import '../Reactscore/app.css'

export default function ReactScore() {
  //1.hooks
  const values = [3, 5, 10, 12]
  const [count1, setcount1] = useState(0);
  const [count2, setcount2] = useState(0);
  const [option, setoption] = useState('');
  let msg = ''
  let final = false
  //2.func

  if (parseInt(option) == parseInt(count1)) {
    // setfinal(true)
    final = true
    msg = 'Player1 is winner'
  }

  if (parseInt(option) == parseInt(count2)) {
    msg = 'Player2 is winner'
    final = true
    // setfinal(true)
  }

  useEffect(() => {
    setcount1(0)
    setcount2(0)
    final = false
    //  setfinal(false)

  }, [option])
  const calplayer1 = () => {
    setcount1(count1 + 1)

  }
  const calplayer2 = () => {
    setcount2(count2 + 1)

  }
  const selectOption = (e) => {
    setoption(e.target.value)
    console.log(option)
  }

  const resetfunc = () => {
    setoption('')
    msg = ''
    final = false
    // setfinal(false)
  }

  //3 return
  return (
    <div className="container-fluid main">

      <div class="container text-center mt-4 pd-2 main2" >



        <div class="row">
          <h1 >{count1}:{count2}</h1>
        </div>

        <div class="row">
          <img class="js-img-protect container-absolute to-all opacity-zero "
            src="https://t4.ftcdn.net/jpg/05/12/64/51/240_F_512645152_VJUHBFUzLXp0qApk5qf08m6CNmb49c3O.jpg" a
            lt="Rainbow Daisy, Beautiful Background, Macro Flower Photography" />
        </div>
        <div class="row">
          {msg &&
            <h1>{msg}</h1>
          }
          <h2>Let's Play</h2>
          <h4>Use the Buttons below to keep Score...</h4>

        </div>
        <div class="row select" >
          <select id="pet-select" onChange={selectOption} >
            <option value="" selected={option == ""}>Select Option</option>
            {

              values.map((cv) => {

                return <option selected={option == cv} value={cv} >{cv}</option>

              })
            }

          </select>
        </div>
      </div>
      <div className='row btn'>
        {
          final ? <>
            <button className='btn btn-danger m-3' onClick={calplayer1} disabled>Player1+</button>
            <button className='btn btn-info bd-2 ' onClick={calplayer2} disabled>Player2+</button>
          </> :
            <>
              <button className='btn btn-danger m-3' onClick={calplayer1} >Player1+</button>
              <button className='btn btn-info bd-2 ' onClick={calplayer2} >Player2+</button>
            </>
        }


      </div>
      <div>
        <button className='btn btn-secondary m-3' onClick={resetfunc}>Reset </button>
      </div>



    </div>
  )
}
