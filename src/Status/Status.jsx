import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApplication } from '../Context/ApplicationProvider'
import '../Cssfile/Status.css'

const Status = () => {
  const { status } = useParams()
  const navigate = useNavigate()
  const { application, DeleteApplication } = useApplication()

  const filteredApps = application.filter(
    (item) => item.status?.toLowerCase() === status?.toLowerCase()
  )

  return (
    <div className="status-page">
      <div className="status-header">
        <h2>
          {status} ({filteredApps.length})
        </h2>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate('/')}
        >
          Back to Board
        </button>
      </div>

      {filteredApps.length === 0 ? (
        <p className="empty-msg">No applications found in {status}.</p>
      ) : (
        <div className="status-grid">
          {filteredApps.map((app) => (
            <div key={app.id} className="status-card">
              <div className="status-card-top">
                <h3>{app.company}</h3>
                <span className="status-badge">{app.status}</span>
              </div>
              <p className="card-role">{app.role}</p>
              <p className="card-meta">
                {app.location} {app.date ? `• ${app.date}` : ''}
              </p>
              {app.stipend && <p className="card-stipend">{app.stipend}</p>}

              <div className="status-card-actions">
                <button
                  type="button"
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    DeleteApplication(app.id)
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Status
