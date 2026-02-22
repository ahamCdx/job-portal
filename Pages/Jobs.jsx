import { useState , useEffect} from 'react'
import Jobcard from '../Components/Jobcard'
import jobsData from '../data/jobs'

const Jobs = () => {
  const [search , setSearch] = useState('');
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [visibleCount, setVisibleCount] = useState(6);



  const locations = [...new Set(jobsData.map(job => job.location))];
  const types = [...new Set(jobsData.map(job => job.type))];

  const filteredJob = jobsData.filter((job)=>{
    const matchSearch = job.title.toLocaleLowerCase()
          .includes(search.toLocaleLowerCase())

    const matchesLocation = location
      ? job.location === location
      : true

    const matchType = type 
       ? job.type === type
       : true   

      return matchSearch  && matchesLocation  && matchType
  })

  useEffect(() => {
    setVisibleCount(6);
  }, [search, location, type]);


  return (
      <>
        <div className='filtered-area'>
          <input type="text"
          placeholder='Search jobs by title'
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          />
          <select value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="">All Locations</option>
            {locations.map((loc, index) => (
              <option key={index} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          {types.map((type, index) => (
            <option key={index} value={type}>
              {type}
            </option>
          ))}
        </select>
        </div>
        <div className='jobs-page'>
          {filteredJob.length>0 ? (
            filteredJob.slice(0,visibleCount).map((job)=>(
              <Jobcard key={job.id} job={job}/>
          ))
          ) : (
            <p className='no-jobs' >No Jobs Found</p>
          )}
        </div>
        {visibleCount < filteredJob.length && (
          <button
            onClick={() => setVisibleCount(prev => prev + 3)}
            className="load-more-btn"
          >
            Load More
          </button>
        )}

      </>
  )
}

export default Jobs
