import { useState } from 'react'
import '../FormbasedUI/app.css'
// import ProfileComponent from './ProfileComponent'
import InterestComponent from './InterestComponent'
import { UNSAFE_decodeViaTurboStream } from 'react-router-dom'
import ProfileComponent from './ProfileComponent'
import Setting from './Setting'

export default function FormLayout() {
    //1.hooks
    const [activeTab, setActiveTab] = useState(0)
    const [errors, seterrors] = useState('')
    const [data, setdata] = useState(
        {
            name: 'Rakesh',
            age: 21,
            email: 'rakesh@gmail.com',
            interests: [],
            theme: ""
        }

    )

    const [tab, setTab] = useState(
        [
            {
                name: 'Profile', component: ProfileComponent,
                validate: () => {
                    const err = {}
                    if (data.name.length < 3) {
                        err.nameE = 'Enter Valid name'
                    }
                    if (data.age == '' || data.age < 18) {
                        err.ageE = 'Enter Valid age'
                    }

                    if (data.email == '' || data.email.length < 2) {
                        err.emailE = 'enter valid email'
                    }
                    seterrors(err)
                    console.log(errors)
                    // console.log(tab[activeTab].validate())
                    return err.nameE || err.ageE || err.emailE ? false : true
                }
            },
            {
                name: 'Interest', component: InterestComponent,
                validate: () => {

                }
            },
            {
                name: 'Settings', component: Setting, validate: () => {

                }
            }
        ]
    )


    //2.func

    const clicknext = () => {

        if (tab[activeTab].validate())
             { setActiveTab(activeTab + 1) }


        // setActiveTab(activeTab + 1)
        console.log(tab[activeTab].validate())


    }
    const clickprev = () => {
        setActiveTab(activeTab - 1)
    }



    const AddComponent = tab[activeTab].component
    //3.return
    return (
        <>

            <div className="s_mainBorder">
                <div className='s_header_main'>


                    {
                        tab.map((cv, idx) => {
                            return <button className='btn btn-first' onClick={() => { setActiveTab(idx) }}>{cv.name}</button>
                        })
                    }
                </div>



                <div>
                    <AddComponent key={tab[activeTab].name} data={data} setdata={setdata} error={errors} />
                </div>

            </div>
            <div className='s_buttons'>
                {activeTab > 0 && <button onClick={clickprev}>Prev</button>}
                {activeTab < tab.length - 1 && <button onClick={clicknext}>Next</button>}
                {activeTab == 0 && <button>Submit</button>}
            </div>

        </>
    )

}