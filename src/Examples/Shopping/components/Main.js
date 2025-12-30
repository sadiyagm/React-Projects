import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"


const data = [
    { 
        id:1,
        item: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
        shortdesc: 'Your perfect pack for everyday use and walks in the...',
        itemDesc: 'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
        itemPrice: 109.5,
        img: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg'

    }
    ,
    {
        id:2,
        item:'Mens Casual Premium Slim Fit T-Shirts',
        shortdesc:'Slim-fitting style, contrast raglan long sleeve,..',
        itemDesc:'Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button',
        itemPrice:22.3,
        img:'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg'

    },
    {id:3,
        item:'Mens Cotton Jacket',
        shortdesc:'great outerwear jackets for Spring/Autumn/Winter, .',
        itemDesc:'great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.',
        itemPrice:55.99,
        img:'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg'
    },
    {id:4,
        item:'John Hardy Womens Legends Naga Gold & Silver Dragon Station Chain Bracelet',
        shortdesc:'From our Legends Collection, the Naga was..',
        itemDesc:'From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the oceans pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.',
         itemPrice:655.99,
        img:'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg'
    },
    {id:5,
        item:'Solid Gold Petite Micropave',
        shortdesc:'atisfaction Guaranteed. Return or ..',
        itemDesc:'Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed and sold by Hafeez Center in the United States. Satisfaction Guaranteed. Return or exchange any order within 30 days.', 
         itemPrice:169.9,
        img:'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg'
    },
    {id:6,
        item:'White Gold Plated Princess',
        shortdesc:'Classic Created Wedding Engagement Solitaire..',
        itemDesc:'Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her. Gifts to spoil your love more for Engagement, Wedding, Anniversary, Valentines Day...',
           itemPrice:9.99,
        img:'https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg'
    }


]

export default function Main() {
    //1hooks
    // const[clicked,setclicked]=useState('true')
    const[clickedItems,setclickedItems]=useState(JSON.parse(window.localStorage.getItem('clickedItems')) || [])

    //2func
    const addItem = (index,item,desc,price,img) => {
       
        // e.preventDefault();

        let clickedItem=
            {id:index,
                itemname:item,
                desc:desc,
                price:price,
                img:img
            }

        
        setclickedItems([...clickedItems,clickedItem])
        // window.localStorage.setItem('clickedItems',JSON.stringify(clickedItems))
     window.location.reload()

     let x =  document.querySelector('.cart-btn')
     if(x.innerHTML=='Remove Item'){
        x.innerHTML="Add to Cart"
     }
     else{
        x.value="Add to Cart"
     }
    }

useEffect(()=>{
    // window.location.no
    window.localStorage.setItem('clickedItems',JSON.stringify(clickedItems))
    // window.location.reload()
},[clickedItems])

    //3
    return (
        <>

            {/* <div className='main'>
                <Header /> */}

            {/* //columns */}
            <div class="container text-center">
                <div class="row align-items-start">

                    {
                        data.map((cv, idx) => {
                            return <>
                                <div key={idx} className="col mt-4">

                                    <div   className='image1-main'>


                                        <div>
                                            <p className="para1" style={{}}>{cv.item}</p>
                                        </div>


                                        <div  >
                                            <p className="para1">{cv.shortdesc}.</p>


                                        </div>
                                        <div > 
                                            <img className="image1" src={cv.img}></img>
                                        </div>
                                        <div className='btn-price'>
                                            <div>
                                                <p>${cv.itemPrice}</p>
                                            </div>
                                            <div key={idx}>
                                                {
                                                  !(idx+1==cv.id) ?
                                                    
                                                    
                                                    (<button  className='cart-btn  font'   
                                                    onClick={()=>{addItem(idx,cv.item,cv.itemDesc,cv.itemPrice,cv.img)}} >
                                                        <p className='addtocart '> Remove Item</p></button>)
                                                        : 
                                                        
                                                        
                                                        (<button className='cart-btn' 
                                                        onClick={()=>{addItem(idx,cv.item,cv.itemDesc,cv.itemPrice,cv.img)}}>
                                                            <p className='addtocart'>Add to Cart</p></button>)
                                                }
                                               
                                            </div>
                                        </div>


                                    </div>


                                </div>
                            </>
                        })
                    }

                    {/* <div class="col mt-4">

                            <div className='image1-main'>


                                <div>
                                    <p className="para1" style={{}}>Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops</p>
                                </div>


                                <div>
                                    <p className="para1">Your perfect pack for everyday use and walks in the...</p>


                                </div>
                                <div>
                                    <img className="image1" src="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg"></img>
                                </div>
                                <div className='btn-price'>
                                    <div>
                                        <p>$100</p>
                                    </div>
                                    <div>
                                        <button className='cart-btn' onClick={addItem}><p className='addtocart'>Add to Cart</p></button>
                                    </div>
                                </div>


                            </div>


                        </div> */}

                    {/* <div class="col mt-4">
                        <div className='image1-main'>

                            <div>
                                <p className="para1" style={{}}>Mens Casual Prem</p>
                            </div>

                            <div>
                                <p className="para1">Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light....</p>


                            </div>
                            <div>
                                <img className="image1" src="https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg"></img>
                            </div>
                            <div className='btn-price'>
                                <div>
                                    <p>$22.3</p>
                                </div>white
                                <div>
                                    <button className='cart-btn'><p className='addtocart'>Add to Cart</p></button>
                                </div>



                            </div>


                        </div>

                    </div> */}

                    {/* <div class="col mt-4">
                        <div className='image1-main'>

                            <div>
                                <p className="para1" style={{}}>Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops</p>
                            </div>

                            <div>
                                <p className="para1">Your perfect pack for everyday use and walks in the...</p>


                            </div>
                            <div>
                                <img className="image1" src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"></img>
                            </div>
                            <div className='btn-price'>
                                <div>
                                    <p>$55.99</p>
                                </div>
                                <div>
                                    <button className='cart-btn'><p className='addtocart'>Add to Cart</p></button>
                                </div>
                            </div>
                        </div>

                    </div> */}


                </div>
            </div>



            {/* <div class="container text-center">
                <div class="row align-items-start">
                    <div class="col mt-4">
                        <div className='image1-main'>

                            <div>
                                <p className="para1" style={{}}>John Hardy Wome</p>
                            </div>

                            <div>
                                <p className="para1">From our Legends Collection, the Naga was inspired by the...</p>


                            </div>
                            <div>
                                <img className="image1" src="https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg"></img>


                            </div>
                            <div className='btn-price'>
                                <div>
                                    <p>$695</p>
                                </div>
                                <div>
                                    <button className='cart-btn'><p className='addtocart'>Add to Cart</p></button>
                                </div>



                            </div>


                        </div>


                    </div>
                    <div class="col mt-4">
                        <div className='image1-main'>

                            <div>
                                <p className="para1" style={{}}>Solid Gold Petite </p>
                            </div>

                            <div>
                                <p className="para1">Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed...</p>


                            </div>
                            <div>
                                <img className="image1 img2" src="https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg"></img>
                            </div>
                            <div className='btn-price'>
                                <div>
                                    <p>$168</p>
                                </div>
                                <div>
                                    <button className='cart-btn'><p className='addtocart'>Add to Cart</p></button>
                                </div>



                            </div>


                        </div>

                    </div>
                    <div class="col mt-4">
                        <div className='image1-main'>

                            <div>
                                <p className="para1" style={{}}>White Gold Plated Pr</p>
                            </div>

                            <div>
                                <p className="para1">Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her....</p>


                            </div>
                            <div>
                                <img className="image1" src="https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg"></img>
                            </div>
                            <div className='btn-price'>
                                <div>
                                    <p>$9.99</p>
                                </div>
                                <div>
                                    <button className='cart-btn'><p className='addtocart'>Add to Cart</p></button>
                                </div>



                            </div>


                        </div>

                    </div>
                </div>
            </div> */}



            {/* </div>       */}
        </>
    )
}