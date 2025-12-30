import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom"
import BreadCrum from "./BreadCrum";

const Products1 = () => {
    const  {id}  = useParams();
    const [products, setProducts] = useState([])
 



    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then((res) => res.json()
                .then((res) => {
                    setProducts(res)
                })
            )
    })
    return (
        <div>
                        <BreadCrum/>

            {products ?
                <div style={{"display":"flex","justifyContent":"center","margin":"10px"}}>
                    <img src={products.thumbnail}></img>
                    <div style={{"height":"300px","width":"300px"}}>
                        <h3>{products.title}</h3>
                        <h5>${products.price}</h5>
                        <h5>{products.description}</h5>


                    </div>
                </div>
               

                : <h3>Loading...</h3>}
        </div>
    )
}

export default Products1