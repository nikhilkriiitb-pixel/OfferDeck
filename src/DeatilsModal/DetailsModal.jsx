import React from 'react'
import '../Cssfile/DetailsModal.css'
import { useNavigate, useParams } from 'react-router-dom'
import { useApplication } from '../Context/ApplicationProvider';


const DetailsModal = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const { application, DeleteApplication } = useApplication();
    const SelectedApplication = application?.find((app) => String(app.id) === String(id))

    const handleDelete = (e) => {
        e.preventDefault()
        const targetId = SelectedApplication?.id

        DeleteApplication(targetId)
        navigate('/', { replace: true })
    }

    return (
        <div className="modal_backdrop">
            <div className="modal_card">
                <div className="modal_header">
                    <div>
                        <h2>{SelectedApplication.company}</h2>
                        <p className="modal_role">{SelectedApplication.role}</p>
                    </div>
                    <span className="modal_badge">{SelectedApplication.status}</span>
                </div>

                <div className="modal_body">
                    <p><strong>ID:</strong> <span>{SelectedApplication.id}</span></p>
                    <p><strong>Location:</strong> <span>{SelectedApplication.location}</span></p>
                    <p><strong>Date:</strong> <span>{SelectedApplication.date}</span></p>
                    <p><strong>Stipend / CTC:</strong> <span>{SelectedApplication.stipend}</span></p>
                    <p><strong>Notes:</strong> <span>{SelectedApplication.notes}</span></p>
                </div>

                <div className="modal_footer">
                    <button
                        onClick={(e) => navigate('/')}
                        type="button" className="modal_close_btn">Close</button>

                    <button
                        onClick={(e) => handleDelete(e)}
                        type="button" className="modal_delete_btn">Delete</button>

                </div>
            </div>
        </div>
    )
}

export default DetailsModal
