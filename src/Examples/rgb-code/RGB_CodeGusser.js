import { useState } from 'react'
import '../rgb-code/codeguesser.css'
import BackgroundClr from '../BackgroundClr';

export default function RGB_CodeGusser() {
    //1 
    const [rgb1, setrgb1] = useState(23);
    const [rgb2, setrgb2] = useState(92);

    const [rgb3, setrgb3] = useState(65);
    const[rgb,setrgb]=useState('')

    //2.func
    const callrgb = () => {
        setrgb1(getRandomColor)
        setrgb2(getRandomColor)
        setrgb3(getRandomColor)
        console.log(rgb1,rgb2,rgb3)

       


    }
    function getRandomColor() {
        return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
      }
    
    



    //3.
    return (
        <div className='main-container'>
            <div class="card card-main">
                <div class="card-body">
                    <h3 class="card-title title">Guess the Color</h3>
                    <p class="card-text rgb-code">RGB Code:rgb({rgb1},{rgb2},{rgb3})</p>
                    <div className='circle-main'>
                        <div className='circle circle1' style={{
                            backgroundColor:rgb1,

                        }} >

                        </div>
                        <div className='circle circle2'  style={{
                            backgroundColor:rgb2,

                        }}>

                        </div>
                        <div className='circle circle3'  style={{
                            backgroundColor:rgb3,

                        }}>

                        </div>

                    </div>
                    <div className='button m-5'>
                        <button className='btn btn-primary' onClick={callrgb}>New Game</button>
                    </div>
                </div>

            </div>
        </div>
    )
}