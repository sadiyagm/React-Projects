import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import BreadCrum from "./BreadCrum"

const Products = () => {
    const [data, setdata] = useState([])
    useEffect(() => {
        fetch(`https://dummyjson.com/products`)
            .then((res) => res.json())
            .then((res) => {
                setdata(res.products)
            })
    }, [])

    console.log(data)
    return (
        <div>
            <BreadCrum/>
            {
                data?.map((cv, id) => {
                    return <div>
                      <Link to ={`/products1/${cv.id}`}>
                        <img src={cv.thumbnail} alt={cv.title}></img>
                        <h3>{cv.title}</h3> 
                        </Link>
                    </div>
                })
            }
        </div>
    )
}

export default Products