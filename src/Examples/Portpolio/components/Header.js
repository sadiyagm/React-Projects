
export default function Header(){
    return(
        <>
        <nav className="navbar navbar-expand-lg ">
                    <div className="container-fluid">
                        <div className=''>
                            <h5 className="navbar-brand" >HANZLA SIBGHAT</h5>
                        </div>

                        <div>
                            <div className="collapse navbar-collapse" id="  ">
                                <div>
                                    <div className="navbar-nav ">
                                        <a className="nav-link active m-2" aria-current="page" href="/home">Home</a>
                                        <a className="nav-link m-2" href="about" >About</a>
                                        <a className="nav-link m-2" href="skills">Skills</a>
                                        <a className="nav-link m-2"href="work">Work</a>
                                    </div>
                                </div>

                            </div>
                        </div>



                    </div>
                </nav>
        </>
    )
}