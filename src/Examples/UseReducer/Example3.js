import React from 'react'

export default function Example3() {
    const initialArg = { username: "", password: "" }
    const reducer = (state, action) => {
        if (action.name == "username") {
            return { ...state, [action.name]: action.value }
        }
        if (action.type == "pwd") {
            // return { ...state, password: action.el.target.value }
        }
    }

    const [state, dispatch] = useReducer(reducer, initialArg)

    const handleChange = (e) => {
        dispatch({
            name: e.target.name,
            value: e.target.value
        })
    }
    console.log(state)

    return (
        <div>
            <input type="text" placeholder="enter Name" name="username"
                value={state.userName}
                // onChange={(e) => dispatch({ type: "username" ,el:e})}

                onChange={handleChange}
            ></input>
            <input type="text" placeholder="enter pwd" value={state.pwd}
                name="pwd"
                onChange={(e) => dispatch({ type: "password", el: e })}
            ></input>

        </div>
    )
}
