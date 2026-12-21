import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Cssfile/Navbar.css'
import { useApplication } from '../Context/ApplicationProvider'
const NavBar = () => {

    const {application} = useApplication()

    const appliedCount = application.filter((item) => item.status === "Applied").length;
    const interviewCount = application.filter((item) => item.status === "Interview").length;
    const offerCount = application.filter((item) => item.status === "Offer").length;
    const rejectedCount = application.filter((item) => item.status === "Rejected").length;


    const navigate = useNavigate()
  return (
      <nav>
        <div className="status_container">
            <button onClick={() => navigate('/status/Applied')}>Applied</button>
            <button onClick={() => navigate('/status/Interview')}>Interview</button>
            <button onClick={() => navigate('/status/Offer')}>Offer</button>
            <button onClick={() => navigate('/status/Rejected')}>Rejected</button>
        </div>

        <div className="input_container">
            <input type="search"  placeholder='Search CompanyName'/>
        </div>

        <div className="Add_container">
            <button onClick={(e)=>navigate('./addapplication')}>Add</button>
        </div>
      </nav>
  )
}

export default NavBar
