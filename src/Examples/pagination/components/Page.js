export const Page = ({ pageclick, nextpage, page, products }) => {
    return (
        <>
            <div style={{
                "display": "flex", "border": " 2px solid black",
                "justifySelf": "center"
            }}>


                {/* <span className={`${page>1?"":"pagenotfound"}`} onClick={pageclick(page-1)}>'Prev'</span> */}
                {/* {
                       [...Array
                        (products.length/10)].map((_, i) => {
                          return  <span key = {i} onClick={(()=>{pageclick(i+1)})}>i+1</span>
                        })

                    } */}

                {/* <span className={`${page<products.length/10?"":"pagenotfound"}`} onClick={pageclick(page-1)}>'Next'</span> */}

                <button className={"m-1"} disabled={(page <= 1 ? "true" : "")} >Prev</button>

                {
                    products?.slice(0, Math.ceil(products?.length / 10)).map((cv, i) => {
                        return <button id={i} className="m-1" onClick={() => { pageclick(cv.id) }}>{cv.id}</button>
                    })
                }
                <button className="m-1" onClick={nextpage}>Next</button>

            </div>

        </>
    )
}