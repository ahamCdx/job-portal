import React from 'react'
import jobsData from '../data/jobs'
import Jobcard from '../Components/Jobcard'

const SavedJob = () => {

    const saveIds = JSON.parse(localStorage.getItem('savedJobs')) || []
    const savedJobs = jobsData.filter((job)=>(
        saveIds.includes(job.id)
    ))

  return (
    <>
  {/* 🔹 TITLE always top */}
  <h2 className="saved-title">❤️ Saved Jobs</h2>

  {/* 🔹 CONDITIONAL CONTENT */}
  {savedJobs.length === 0 ? (
    <div className="empty-center">
      <p>No Saved Jobs Yet!</p>
    </div>
  ) : (
    <div className="saved-job-page">
      {savedJobs.map((job) => (
        <Jobcard key={job.id} job={job} />
      ))}
    </div>
  )}
</>
  )
}

export default SavedJob
