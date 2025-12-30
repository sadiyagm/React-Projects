import React, { useEffect } from 'react'
import './app.css'

export default function InfiniteScroll() {
    const [count, setCount] = useState(50)
    const elem = []
    for (let i = 1; i <= count; i++) {
        elem.push(<div key={i}>{i}</div>)
    }
    useEffect(() => {
        const handleScroll = () => {
            if (window.innerHeight + window.screenY >= window.document.body.offsetHeight - 30) {

                setCount(count + 1)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [count])

    return (
        <div>
            <p>{elem}</p>
        </div>
    )
}
