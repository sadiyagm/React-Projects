import { useEffect, useState } from 'react';
import './app.css'
import { JobsInfo } from './JobsInfo';


export default function JobBoard() {
    const [data, setdata] = useState([])
    const [startpage, setstartPage] = useState(0)
    const [endpage, setendPage] = useState(6)

    const fetchData = async () => {
        try {
            // Fetch the list of job story IDs
            const response1 = await fetch('x');
            const jobStoryIds = await response1.json();

            const jobStories = []
            jobStoryIds.forEach(async (id) => {
                await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
                    .then(data => {
                        data.json().then(jsonData => {
                            jobStories.push(jsonData)
                            setdata([...jobStories])

                        })
                    });
            })
            // setdata(jobStories);


            // Fetch details for each job story concurrently
            // const jobStories = await Promise.all(
            //     jobStoryIds.map(async (id) => {
            //         const response2 = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
            //         return response2.json();
            //     })
            // );

            // Set the fetched job stories to state
            setdata(jobStories);


        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    const callnum = () => {
        setstartPage(startpage + 6)
        setendPage(endpage + 6)
        console.log(startpage, endpage)
    }
    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <h1>Hacker News Jobs Board</h1>
            {
                !data.length ? <h4>Loading...</h4> :
                    <div className='s_main'>

                        {
                            data.slice(startpage, endpage).map((cv) => {
                                return <JobsInfo title={cv.title} url={cv.url} by={cv.by} time={cv.time} />
                            })
                        }
                        {endpage < data.length ? <button onClick={callnum}>Load More</button> : ""}

                    </div>


            }


        </>
    )
}