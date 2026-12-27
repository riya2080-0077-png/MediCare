
import { useState, useEffect } from 'react'

function FindDoctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/doctors/'
        )

        const data = await response.json()

        if (response.ok) {
          setDoctors(data)
        } else {
          console.log(data)
        }
      } catch (error) {
        console.log('Doctors Error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDoctors()
  }, [])

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.name} ${doctor.specialization}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="dashboard-main">
      <h1>Find Doctors</h1>
      <p>Find the right doctor for your healthcare needs.</p>

      <input
        type="text"
        placeholder="Search doctor or specialization..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading doctors...</p>
      ) : filteredDoctors.length > 0 ? (
        <div className="doctor-list">
          {filteredDoctors.map((doctor) => (
            <div className="stat-card" key={doctor.id}>
              <h2>{doctor.name}</h2>
              <p>{doctor.specialization}</p>
              <p>{doctor.available ? 'Available' : 'Not Available'}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No doctors found.</p>
      )}
    </div>
  )
}

export default FindDoctors
