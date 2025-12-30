import { useEffect, useMemo, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import Swal from 'sweetalert2'


export default function Cart() {
  //1
  let navigate = useNavigate()


  // let x;
  // if(window.localStorage.getItem('clickedItems')===null){
  //    x =[]
  // }  
  // else {
  //   x=JSON.parse(window.localStorage.getItem('clickedItems'))
  // }
  const [data, setdata] = useState(JSON.parse(window.localStorage.getItem('clickedItems')))
  // const Swal = require('sweetalert2')
  //2.
  const shopnow = () => {

    navigate('/')

  }


const delItem=(idx,item)=>{
  let updatedData=data.splice(idx,1)
  console.log(updatedData)
  console.log(data)
   setdata(data)
  window.localStorage.setItem('clickedItems',JSON.stringify(data))
  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Item Removed",
    showConfirmButton: false,
    timer: 1500
  }); 
  
  setTimeout(() => {
    window.location.reload();
  }, 2000);
  
 
}



  //3

  return (


    <>
      <div className="maincart">

        <div className="container text-center mt-5">
          <div className="row align-items-start rowalign">
<div class="col col-3">
                      <p className="color">Yoour Cart</p>
                      <h1 className="color">SUMMARY</h1>
                      <p className="color">Total Items:{data.length}</p>
                      <div>
                        <h5 className="color">Total Amount:
                          {
                          data.reduce((i,n)=>{
                            return i+n.price
                          },0)
                          }
                          </h5>
                        <button className="btn btn-success">CHECK NOW</button>
                      </div>
                    </div>

          

            {
              data ? (
                data.map((cv) => {
                  return <>
                    <div key={cv.id} class="col col-1">
                      <div>
                        <img className="img" src={cv.img}></img>
                      </div>


                    </div>
                    <div class="col col-2">

                      <div class="row row-1">
                        <h5>{cv.itemname}</h5>
                        <div className="para">
                          <p className="p1">{cv.desc}</p>
                        </div>
                        <div className="circle">
                          <div>
                            <p>{cv.price}</p>
                          </div>
                          <div className="deleteicon">
                            <button className="btn btn-link btn-danger Cbutton" onClick={()=>{delItem(cv.idx,cv.itemname)}}>
                            <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M864 256H736v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80H160c-17.7 0-32 14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zm-200 0H360v-72h304v72z"></path></svg>

                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                    
                    

                  </>
                })
              ) : (<div className="emptyCart">
                <h1 className="mt-5">Your Cart is Empty</h1>
                <button className="btn btn-secondary" onClick={shopnow}>Shop Now</button>

              </div>)
            }


            

            {/* <div className="col col-1">
              <div>
                <img className="img" src="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg"></img>
              </div>


            </div>
            <div className="col col-2">

              <div className="row row-1">
                <h5>Mens Casual Premium Slim Fit T-Shirts</h5>
                <div className="para">
                  <p className="p1">Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.</p>
                </div>
                <div className="circle">
                  <div>
                    <p>22.3</p>
                  </div>
                  <div className="deleteicon">
                  <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M864 256H736v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80H160c-17.7 0-32 14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zm-200 0H360v-72h304v72z"></path></svg>
                  </div>
                </div>

              </div>
            </div>
            <div className="col col-3">
              <p className="color">Yoour Cart</p>
              <h1 className="color">SUMMARY</h1>
              <p className="color">Total Items:</p>
              <div>
                <h5 className="color">Total Amount:</h5>
                <button className="btn btn-success">CHECK NOW</button>
              </div>
            </div> */}
          </div>
        </div>
        {/* <div className="emptyCart">
        <h1 className="mt-5">Your Cart is Empty</h1>
        <button className="btn btn-secondary" onClick={shopnow}>Shop Now</button>

        </div> */}
      </div>



    </>
  )
}