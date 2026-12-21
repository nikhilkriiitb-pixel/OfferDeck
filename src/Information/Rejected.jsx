import React from 'react'
import '../Cssfile/LoginDashboard.css'
import { MORE_APPLICATIONS } from '../utils/Data'
import { useApplication } from '../Context/ApplicationProvider'
import { useNavigate } from 'react-router-dom'

const Rejected = () => {

  const navigate = useNavigate();
  const { application, DeleteApplication, updateStatus } = useApplication()



  const FilteredApplication = application.filter((application) => application.status === "Rejected")


  return (
    <>

      <h2 class="Section_type">REJECTED</h2>

      {FilteredApplication.map((application) => (

        <div key={application.id} className="card_container">

          <div className="card_header">
            <h3 className="company_name">{application.company}</h3>
            <span className="status_badge">{application.status}</span>
          </div>

          <p className="role_name">{application.role}</p>
          <p className="meta_info">{application.location} • {application.appliedDate}</p>
          <p className="stipend_info">{application.stipend}</p>

          <div className="card_footer">
            <select value={application.status} defaultValue="Interview" aria-label="Change status for Razorpay"
              onChange={(e) => updateStatus(application.id, e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
            
            <a
              href={`/DetailModal/${application.id}`}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                navigate(`/DetailModal/${application.id}`)
              }}
            >
              Details
            </a>

            <button
              onClick={(e) => { e.stopPropagation(); DeleteApplication(application.id) }}
            >Delete</button>
          </div>


        </div>

      ))}

    </>
  )
}

export default Rejected
