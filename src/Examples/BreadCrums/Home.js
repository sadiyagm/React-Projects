import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import BreadCrum from "./BreadCrum"

const Home = () => {
    const [data, setdata] = useState([])
    useEffect(() => {
        fetch(`https://dummyjson.com/products`)
            .then((res) => res.json())
            .then((res) => {
                const dataslice = res.products.slice(0, 6)
                setdata(dataslice)
            })
    }, [])
 
    return (

        <div>

            <h3>Home Page</h3>
            <span>Trending Products </span>
            <div>
                {
                    data.map((cv) => {
                        return <>
                        <Link to ={`/products1/${cv.id}`}>
                        <img src={cv.thumbnail} alt={cv.title}></img>
                        <h3>{cv.title}</h3> 
                        </Link>
                      
                      
                        </>
                    })
                }
                <Link to="/products">
                      <button>View All Products</button>
                      </Link>
            </div>
        </div>
    )
}

export default Home