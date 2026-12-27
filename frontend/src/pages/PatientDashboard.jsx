
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function PatientDashboard() {
  const [profile, setProfile] = useState(null)
  const [stats, setStats] = useState(null)
  const [appointments, setAppointments] = useState([])
  const navigate = useNavigate()

  const handleLogout = () => {
  localStorage.removeItem('token')
  navigate('/login')
}



  // Fetch Patient Profile
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token')

      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/patients/profile/',
          {
            method: 'GET',
            headers: {
              'Authorization': `Token ${token}`,
            },
          }
        )

        const data = await response.json()

        if (response.ok) {
          setProfile(data)
        }
      } catch (error) {
        console.log('Profile Error:', error)
      }
    }

    fetchProfile()
  }, [])

  // Fetch Appointment Statistics
  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem('token')

      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/patients/dashboard-stats/',
          {
            method: 'GET',
            headers: {
              'Authorization': `Token ${token}`,
            },
          }
        )

        const data = await response.json()

        if (response.ok) {
          setStats(data)
        }
      } catch (error) {
        console.log('Stats Error:', error)
      }
    }

    fetchStats()
  }, [])

  // Fetch Patient Appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      const token = localStorage.getItem('token')

      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/appointments/my-appointments/',
          {
            method: 'GET',
            headers: {
              'Authorization': `Token ${token}`,
            },
          }
        )

        const data = await response.json()

        if (response.ok) {
          setAppointments(data)
        }
      } catch (error) {
        console.log('Appointments Error:', error)
      }
    }

    fetchAppointments()
  }, [])

  // Cancel Appointment
  const handleCancelAppointment = async (appointmentId) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this appointment?'
    )

    if (!confirmCancel) {
      return
    }

    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/appointments/${appointmentId}/cancel/`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Token ${token}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Appointment cancelled successfully!')

        setAppointments((previousAppointments) =>
          previousAppointments.map((appointment) =>
            appointment.id === appointmentId
              ? { ...appointment, status: 'cancelled' }
              : appointment
          )
        )

        setStats((previousStats) => {
          if (!previousStats) return previousStats

          const oldAppointment = appointments.find(
            (appointment) => appointment.id === appointmentId
          )

          const updatedStats = { ...previousStats }

          if (oldAppointment?.status === 'pending') {
            updatedStats.pending_appointments -= 1
          }

          if (oldAppointment?.status === 'confirmed') {
            updatedStats.confirmed_appointments -= 1
          }

          updatedStats.cancelled_appointments += 1

          return updatedStats
        })

      } else {
        alert(data.error || 'Unable to cancel appointment.')
      }

    } catch (error) {
      console.log('Cancel Error:', error)
      alert('Something went wrong!')
    }
  }

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <h2 className="dashboard-logo">✚ MediCare</h2>

        <nav className="sidebar-menu">
          <a href="#" className="active">Dashboard</a>
          <a href="#">My Appointments</a>
          <a href="#">Find Doctors</a>
          <a href="#">My Profile</a>
        </nav>

       <button className="logout-btn" onClick={handleLogout}>
  Logout
</button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Patient Dashboard</h1>
            <p>
              Welcome back, {profile ? profile.username : 'Patient'}!
            </p>
          </div>

          <div className="patient-info">
            <span>
              {profile ? profile.username : 'Loading...'}
            </span>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="dashboard-welcome">
          <h2>Your Health, Our Priority!</h2>
          <p>
            Manage your appointments and stay connected with doctors.
          </p>
        </section>

        {/* Statistics */}
        <section className="dashboard-stats">

          <div className="stat-card">
            <h3>Total Appointments</h3>
            <h2>{stats ? stats.total_appointments : 'Loading...'}</h2>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <h2>{stats ? stats.pending_appointments : 'Loading...'}</h2>
          </div>

          <div className="stat-card">
            <h3>Confirmed</h3>
            <h2>{stats ? stats.confirmed_appointments : 'Loading...'}</h2>
          </div>

          <div className="stat-card">
            <h3>Rejected</h3>
            <h2>{stats ? stats.rejected_appointments : 'Loading...'}</h2>
          </div>

          <div className="stat-card">
            <h3>Cancelled</h3>
            <h2>{stats ? stats.cancelled_appointments : 'Loading...'}</h2>
          </div>

        </section>

        {/* Recent Appointments */}
        <section className="appointments-section">
          <h2>Recent Appointments</h2>

          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.length > 0 ? (
                appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.doctor_name}</td>
                    <td>{appointment.appointment_date}</td>
                    <td>{appointment.appointment_time}</td>

                    <td>
                      <span className={`status-badge ${appointment.status}`}>
                        {appointment.status}
                      </span>
                    </td>

                    <td>
                      {appointment.status === 'pending' ||
                      appointment.status === 'confirmed' ? (
                        <button
                          className="cancel-appointment-btn"
                          onClick={() =>
                            handleCancelAppointment(appointment.id)
                          }
                        >
                          Cancel
                        </button>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No appointments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

      </main>
    </div>
  )
}

export default PatientDashboard
