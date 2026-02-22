import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import jobsData from '../data/jobs'
import { useState } from 'react'
  localStorage.clear()

const Apply = () => {
  const navigate = useNavigate()
  const {id} = useParams()
  const job = jobsData.find((job)=>job.id===Number(id))
  if(!job){
  return <p>Job Not Found !</p>
 }
const [formData , setFormData] = useState({
  name : '',
  email : '',
  resume : ''
})
 
function handleChange(e){
  setFormData({
    ...formData , [e.target.name] : e.target.value
  })
}
function handleSubmit(e){
  e.preventDefault();
  const appliedJobs = JSON.parse(localStorage.getItem('appliedJobs'))  || []
  const alreadyAppliedjob = appliedJobs.find((item)=>
   (
    item.jobId === job.id && item.email===formData.email
   )
  )
  if (alreadyAppliedjob) {
    alert("❌ You have already applied for this job!");
    return;
  }
  const newApplication = {
    jobId: job.id,
    title: job.title,
    company: job.company,
    name: formData.name,
    email: formData.email,
    resume: formData.resume,
  }

  localStorage.setItem('appliedJobs',JSON.stringify([...appliedJobs , newApplication]))
  alert("Application submitted successfully!");
  navigate("/applied");
  setFormData({
  name : '',
  email : '',
  resume : ''
})
}
  return (
   <div className="center-page">
     <div className='apply-wrapper'>
      <h2>Applying for the {job.title}</h2>
      <form className="apply-form" onSubmit={handleSubmit}>
        <input type="text"
         placeholder='Your Name'
         name='name'
         value={formData.name}
         required
         onChange={handleChange}
        />
        <input type="email"
         placeholder='Your Email'
         name='email'
         value={formData.email}
         required
         onChange={handleChange}
        />
        <input type="text"
         placeholder='Resume Link (Google Drive / PDF)'
         name='resume'
         value={formData.resume}
         required
         onChange={handleChange}
        />
        <button  disabled={!formData.name || !formData.email || !formData.resume} type='submit' className='applyNow'>Apply Now</button>
      </form>
    </div>
   </div>
  )
}

export default Apply
