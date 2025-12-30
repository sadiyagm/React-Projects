import { useState } from "react"
import SelectableGrid from "./components/SelectableGrid"

export default function GridMain() {
    const [row, setrow] = useState(new Array(15).keys())
    const [col, setcol] = useState(new Array(10).keys())

    return (
        <>
            <SelectableGrid rows={10} col={10} />

        </>
    )
}