import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Jobcard = ({ job }) => {
  const [savedJobs, setSavedJobs] = useState([])

  // load saved jobs on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('savedJobs')) || []
    setSavedJobs(stored)
  }, [])

  const isSaved = savedJobs.includes(job.id)

  function saveJob(jobId) {
    if (savedJobs.includes(jobId)) {
      alert("❌ Job already saved!")
      return
    }

    const updated = [...savedJobs, jobId]
    setSavedJobs(updated)
    localStorage.setItem('savedJobs', JSON.stringify(updated))
    alert("❤️ Job saved!")
  }

  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p>🔉 Company - {job.company}</p>
      <p>📍 Location - {job.location}</p>
      <p>⏳ Type - {job.type}</p>

      <Link className="view-Btn" to={`/jobs/${job.id}`}>
        View
      </Link>

      <button
        disabled={isSaved}
        className="saveBtn"
        onClick={() => saveJob(job.id)}
      >
        {isSaved ? "Saved" : "❤️ Save"}
      </button>
    </div>
  )
}

export default Jobcard
