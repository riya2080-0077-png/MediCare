
import { useState, useEffect } from 'react'
import '../App.css'

function DoctorDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem('token')

      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/appointments/doctor-dashboard-stats/',
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        )

        const data = await response.json()

        if (response.ok) {
          setStats(data)
        } else {
          console.log(data)
        }
      } catch (error) {
        console.log('Dashboard Error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return <h2>Loading Dashboard...</h2>
  }

  if (!stats) {
    return <h2>Unable to load dashboard statistics.</h2>
  }

  return (
    <div className="doctor-dashboard">

      <h1>Doctor Dashboard</h1>
      <p>Welcome! Manage your appointments and patients.</p>

      <div className="doctor-stats-container">

        <div className="doctor-stat-card">
          <h3>Total Appointments</h3>
          <h2>{stats.total_appointments}</h2>
        </div>

        <div className="doctor-stat-card">
          <h3>Pending</h3>
          <h2>{stats.pending_appointments}</h2>
        </div>

        <div className="doctor-stat-card">
          <h3>Confirmed</h3>
          <h2>{stats.confirmed_appointments}</h2>
        </div>

        <div className="doctor-stat-card">
          <h3>Rejected</h3>
          <h2>{stats.rejected_appointments}</h2>
        </div>

      </div>

    </div>
  )
}

export default DoctorDashboard
