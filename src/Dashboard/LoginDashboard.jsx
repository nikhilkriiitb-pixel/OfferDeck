import React from 'react'
import '../Cssfile/LoginDashboard.css'
import All from '../Information/All'
import Interview from '../Information/Interview'
import Offer from '../Information/Offer'
import Rejected from '../Information/Rejected'

const LoginDashboard = () => {
  return (
    <div className="parent_container">

      <div className="information_section">
        <All/>
      </div>

      <div className="information_section">
        <Interview/>
      </div>

      <div className="information_section">
        <Offer/>
      </div>


      <div className="information_section">
        <Rejected/>
      </div>
      
    </div>
  )
}

export default LoginDashboard
