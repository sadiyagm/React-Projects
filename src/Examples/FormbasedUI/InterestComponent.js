
import { useState } from 'react'
import '../FormbasedUI/app.css'

export default function InterestComponent({ data, setdata }) {
    //1.hooks
    const { interests } = data
    // const [flag, setflag] = useState({ coding: false, dancing: false, singing: false })
    const handlechange = (e) => {
        if (e.target.checked) {
            data.interests = [...data.interests, e.target.value]
        } else {
            data.interests = data.interests.filter(interest => interest != e.target.value)
        }
        // if (e.target.name === 'coding') {
        // console.log(e)
        // setflag({ ...flag, [e.target.name]: e.target.checked })

        setdata({ ...data })
        // }
        // if (e.target.name === 'dancing') {
        //     setflag({...flag,[e.target.name]:true.target.checked})

        // }
        // if (e.target.name === 'singing') {
        //     setflag({...flag,[e.target.name]:e.target.checked})

        // }


    }

    // const [interest, setinterest] = useState(JSON.parse(window.localStorage.getItem('Interest')) || {})

    //2.func
    // const selectlang = (e) => {

    //     setinterest({
    //         ...interest,
    //         [e.target.name]: [...interest.language, e.target.value]
    //     })

    // }

    // const selecthobbies = (e) => {
    //     setinterest({ ...interest, [e.target.name]: [...interest.hobbies, e.target.value] })
    // }
    // const selectfield = (e) => {
    //     setinterest({ ...interest, [e.target.name]: e.target.value })
    // }
    // const selectcity = (e) => {
    //     setinterest({ ...interest, [e.target.name]: e.target.value })
    // }
    // const selectgender = (e) => {
    //     setinterest({ ...interest, [e.target.name]: e.target.value })
    // }

    //3.return
    return (
        <div className="s_profileMain">


            <label><input type="checkbox" name="coding" value="coding" checked={interests.includes('coding')} onChange={handlechange}></input> Coding</label>
            <label><input type="checkbox" name="dancing" value="dancing" checked={interests.includes('dancing')} onChange={handlechange}></input> dancing</label>

            <label><input type="checkbox" name="singing" value="singing" checked={interests.includes('singing')} onChange={handlechange}></input> singing</label>



            {/* <form>

                    <h4>1.Enter the Languages you know</h4>
                    <div className='s_interestprog'>

                        <input type="checkbox"
                            name="language" onClick={selectlang}
                            value="C" /> C <br></br>
                        <input type="checkbox"
                            name="language" onClick={selectlang}
                            value="C++" /> C++<br></br>
                        <input type="checkbox"
                            name="language" onClick={selectlang}
                            value="Java" /> Java<br></br>
                        <input type="checkbox"
                            name="language" onClick={selectlang}
                            value="Python" /> javascript

                    </div>
                    <h4>2.Choose your hoobies</h4>
                    <div className='s_interestgeneral'>
                        <input type="checkbox" name="hobbies" onClick={selecthobbies} value="dancing"></input>
                        <label>dancing</label> <br></br>
                        <input type="checkbox" name="hobbies" onClick={selecthobbies} value="singing"></input>
                        <label>singing</label> <br></br>
                        <input type="checkbox" name="hobbies" onClick={selecthobbies} value="Art"></input>
                        <label>Art</label><br></br>
                        <input type="checkbox" name="hobbies" onClick={selecthobbies} value="Others"></input>
                        <label>others</label>
                    </div>
                    <h4>3.Select your field</h4>
                    <div className='s_interestfield'>
                        <input type="radio" name="field" value="software" onClick={selectfield} />Software
                        <input type="radio" name="field" value="hardware" onClick={selectfield} />hardware

                    </div>
                    <h4>3.Select your city</h4>
                    <div className='s_interestfield'>
                        <select name="city" id="city-select" onClick={selectcity}>
                            <option value="">--Please choose an option--</option>
                            <option value="Bangalore">Bangalore</option>
                            <option value="Mumbai">Mumbai</option>
                            <option value="hydrabad">hydrabad</option>
                            <option value="delhi">delhi</option>
                            <option value="Kerala">Kerala</option>
                            <option value="Taimlnadu">Taimlnadu</option>
                        </select>

                    </div>
                    <h4>4.Select your gender</h4>
                    <div className='s_interestfield'>
                        <input type="radio" value="Male" name="gender"onClick={selectgender} />Male
                        <input type="radio" value="Female" name="gender" onClick={selectgender} />female

                    </div>


                </form> */}




        </div >
    )

}