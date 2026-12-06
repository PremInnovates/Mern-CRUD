const MyNavbar =() =>{
    return(
    <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="cotainer">
        
        
        <a className="navbar-brand" href="/">Course Management</a>

        <div className="navbar-nav">
            <a className="nav-link" href="/">Home</a>
            <a className="nav-link" href="/add">Add Courses</a>
            <a className="nav-link" href="/view">View Courses</a>
        </div>

        </div>
    </nav>
    )
}

export default MyNavbar