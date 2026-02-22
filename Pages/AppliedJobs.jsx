import React from 'react'

const AppliedJobs = () => {
    const appliedJobs = JSON.parse(localStorage.getItem('appliedJobs')) || []

  return (
    <div className="center-page">
      <div className='applied-job-pages'>
       <h2>Applied Jobs</h2>
        {appliedJobs.length===0 ?
          (<p>No Jobs Applied Yet !</p>) :
          (appliedJobs.map((job,index)=>(
            <div key={index} className='applied-job-card'>
                <h3>{job.title}</h3>
                <p>{job.company}</p>
                <p>Applied by: {job.name}</p>
            </div>
          ))) 
        }
    </div>
    </div>
  )
}

export default AppliedJobs
