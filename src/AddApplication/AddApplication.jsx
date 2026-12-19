import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApplication } from '../Context/ApplicationProvider'
import '../Cssfile/AddApplication.css'

const AddApplication = () => {
    const navigate = useNavigate()
    const { addApplication } = useApplication()

    const [Company, setCompany] = useState('')
    const [Role, setRole] = useState('')
    const [Location, setLocation] = useState('')
    const [appliedDate, setAppliedDate] = useState('')
    const [Stipend, setStipend] = useState('')
    const [Notes, setNotes] = useState('')
    const [status, setStatus] = useState('Applied')

    function Handlesubmit(e) {
        e.preventDefault()

        addApplication({
            company: Company,
            role: Role,
            location: Location,
            appliedDate,
            stipend: Stipend,
            notes: Notes,
            status,
        })

        navigate('/')
    }

    return (
        <div className="main_container">
            <div className="form_container">
                <form onSubmit={Handlesubmit}>
                    <input
                        type="text"
                        placeholder="Company"
                        value={Company}
                        onChange={(e) => setCompany(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Role"
                        value={Role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Location"
                        value={Location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Applied Date"
                        value={appliedDate}
                        onChange={(e) => setAppliedDate(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Stipend"
                        value={Stipend}
                        onChange={(e) => setStipend(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Notes"
                        value={Notes}
                        onChange={(e) => setNotes(e.target.value)}
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    <button type="submit" className="submit">SUBMIT</button>
                    <button
                        type="button"
                        className="back"
                        onClick={() => navigate('/')}
                    >
                        BACK
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AddApplication
