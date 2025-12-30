import { Link, useLocation } from "react-router-dom";

const BreadCrum = () => {
       const location = useLocation()
      const pathnames=  location.pathname.split('/').filter((x)=>x)
      let breadcrums= "";
    return (
        <div style={{"display":"flex","justifyContent":"center"}}>
            <Link to="/">Home</Link>
            {
                pathnames?.map((cv,id)=>{
                    breadcrums+=`/${cv}`
                    const isLast=id===pathnames.length-1
          return isLast?<div key={breadcrums}> /{cv}</div>:(<Link key={breadcrums} to={breadcrums}>/{cv}</Link>)
                })
            }
        </div>
    )
}

export default BreadCrum;