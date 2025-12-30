import { Navigate } from "react-router-dom"

export const JobsInfo = ({ title, url, by, time }) => {
 const formattedTime = new Date(time*1000).toLocaleString()
    return (
        <div className='s_jobdetails'>
            <div style={{ "fontWeight": "bold", "fontSize": "x-large" }}>
                <a style={{ "textDecoration": "none", "color": "black" }} href={url} target="_blank" rel="noopener">{title}</a>.
            </div>
            <div className="s_job">
                <p>By {by}.</p><p>{formattedTime}</p>
            </div>
        </div>
    )
}

// export default JobsInfo;