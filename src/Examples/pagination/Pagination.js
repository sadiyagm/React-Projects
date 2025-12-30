import { useEffect, useState } from "react";
// import ProductCart from "./components/ProductCart";
import { Page } from "./components/Page";
import { ProductCart } from "./components/ProductCart";



export default function Pagination() {
    const [products, setproducts] = useState()
    const [page, setpage] = useState(1)
    const [message, setmessage] = useState();



    const fetchProducts = async () => {
        let res = await fetch('https://dummyjson.com/products?limit=500')
        let data = await res.json()
        setproducts(data.products)

    }



    const pageclick = (i) => {
        setmessage('')
        setpage(i)
        console.log(page)

    }
    const prevPage = () => {
        if (page <= 1) {
            setmessage('No pages found')
        }
        else {

            setpage(page - 1)

        }
        console.log(page)
    }
    const nextpage = () => {


        if (page > products.length / 10) {
            setmessage('No pages found')
        }
        else {
            setpage(page + 1)

        }
    }

    useEffect(() => {
        fetchProducts();
    }, [])

    // console.log(products?.slice(0, products?.length / 10+1).map((cv, i) => {
    //     return cv.id}))
    return (
        <>
            <div>
                {message && <h1 style={{ height: "700px", textAlign: "center" }}>{message}</h1>}
                {
                    !message && products?.slice(page * 10 - 10, page * 10).map((cv, id) => {
                        return <ProductCart id={cv.id} img={cv.thumbnail} title={cv.title} idx={id} />



                    })
                }

                <Page pageclick={pageclick} nextpage={nextpage} page={page} products={products} />


            </div>
        </>
    )
}