import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Cssfile/Navbar.css'
const NavBar = () => {
    const navigate = useNavigate()
  return (
      <nav>
        <div className="status_container">
            <span>Applied</span>
            <span>Interview</span>
            <span>Offer</span>
            <span>Rejected</span>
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
