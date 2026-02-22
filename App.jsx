import React from 'react'
import Jobs from './Pages/Jobs'
import { Route, Routes } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import JobDetails from './Pages/JobDetails'
import Apply from './Pages/Apply'
import AppliedJobs from './Pages/AppliedJobs'
import SavedJob from './Pages/SavedJob'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
localStorage.clear()
const App = () => {
  return (
    <BrowserRouter>
  <div className="app-container">
    <Navbar />

    <main className="page-content">
      <Routes>
        <Route path="/" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/apply/:id" element={<Apply />} />
        <Route path="/applied" element={<AppliedJobs />} />
        <Route path="/saved" element={<SavedJob />} />
      </Routes>
    </main>

    <Footer />
  </div>
</BrowserRouter>
  )
}

export default App
