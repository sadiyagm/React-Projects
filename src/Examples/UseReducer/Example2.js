import React, { useReducer } from 'react'

export default function Example2() {
    const initialArg = { count: 0 }
    function reducer(state, action) {
        if (action.type == "increment") {
            return { count: state.count + 1 }
        }
        else if (action.type == "decrement") {
            return { count: state.count - 1 }
        }
        else if (action.type == "reset") {
            return { count: 0 }
        }
        else {
            return state
        }

        // switch (action.type ) {
        //     case "increment":
        //         return { count: state.count + 1 }
        //     case "decrement":
        //         return { count: state.count - 1 }
        //     case "reset":
        //         return { count: 0 }
        //     default:
        //         return state;
        // }
    }

    const [state, dispatch] = useReducer(reducer, initialArg)


    return (
        <div>
            <label>{state.count}</label>
            <br />
            <button onClick={() => dispatch({ type: "increment" })}>+</button>
            <button onClick={() => dispatch({ type: "decrement" })}>-</button>
            <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
        </div>
    )
}
