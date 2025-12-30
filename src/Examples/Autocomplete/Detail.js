import { useLocation } from "react-router-dom"


export default function Detail(){
const location =useLocation();
const {cv} =location.state
    return(
        <>
        <div className="detail-main m-2">
        <span className="s_ing "> <h5>Ingredients Required:</h5>
        {cv.ingredients}</span>
        <p style={{"textAlignLast": "left","fontSize":"larger"}}><h5>INSTRUCTIONS:</h5>
        {cv.instructions}</p>
        </div>
       
        </>
    )
}