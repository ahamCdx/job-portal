import React from 'react'
import { useParams } from 'react-router-dom'
import jobsData from '../data/jobs'
import { Link } from 'react-router-dom'

const JobDetails = () => {
    const {id} = useParams()
    const job = jobsData.find((job)=>job.id===Number(id))
    if(!job){
        return <h2>Job Not Found !</h2>
    }
  return (
    <div className="job-details-wrapper">
        <div>
            <h1>{job.title}</h1>
        </div>
        <div className='job-details' style={{ padding: "20px" }}>
            <p><strong>🔉Company :</strong> {job.company}</p>
            <p><strong>📍Location :</strong> {job.location}</p>
            <p><strong>⏳Type :</strong> {job.type}</p>
            <p><strong>💲Salary :</strong> {job.salary}</p>
            <p><strong>📠Description :</strong> {job.description}</p>
        </div>
        <div >
            <Link to={`/apply/${job.id}`} className="applyBtn">Apply Now</Link>
        </div>
    </div>
  )
}

export default JobDetails
