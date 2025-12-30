

export const ProductCart = ({ id, img, title, idx }) => {
    return <>
        <span key={idx} style={{
            "margin": "20px", "padding": "0", "display": "grid", "gap": "20px",
            "gridTemplateColumns": "1fr", "listStyleType": "none", "paddingLeft": "30px",
            "borderStyle": "outset", "width": "20vw", "background": "darkslateblue",
            "fontSize": "14px"
        }}
        >
            <img style={{ "border": "thick", "curs or": "pointer" }}

                src={img} alt={title}></img>
        </span>
        <span style={{ "paddingLeft": "90px", "textAlign": "center" }}
        >id-{id} {title}</span>
    </>
}