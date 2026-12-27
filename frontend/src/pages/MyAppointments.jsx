
import { useState, useEffect } from 'react'

function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [sort, setSort] = useState('latest')

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null)

  // Fetch Appointments
  const fetchAppointments = async () => {
    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/appointments/my-appointments/?search=${search}&status=${status}&sort=${sort}`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        setAppointments(data)
      } else {
        console.log(data)
      }
    } catch (error) {
      console.log('Appointments Error:', error)
    }
  }

  useEffect(() => {
    fetchAppointments()
  }, [search, status, sort])

  // Cancel Appointment
  const handleCancel = async () => {
    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/appointments/${selectedAppointmentId}/cancel/`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        setShowCancelModal(false)
        setSelectedAppointmentId(null)
        fetchAppointments()
      } else {
        alert(JSON.stringify(data))
      }
    } catch (error) {
      console.log('Cancel Error:', error)
      alert('Something went wrong!')
    }
  }

  return (
    <div className="my-appointments-page">

      <h1>My Appointments</h1>
      <p>Manage and track all your doctor appointments.</p>

      {/* Search and Filters */}
      <div className="appointment-filters">

        <input
          type="text"
          placeholder="Search doctor name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
        </select>

      </div>

      {/* Appointments Table */}
      <div className="appointments-table-container">
        <table className="appointments-table">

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
                    {appointment.status === 'pending' ? (
                      <button
                        className="cancel-appointment-btn"
                        onClick={() => {
                          setSelectedAppointmentId(appointment.id)
                          setShowCancelModal(true)
                        }}
                      >
                        Cancel
                      </button>
                    ) : (
                      <span>-</span>
                    )}
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-appointments">
                  No appointments found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="cancel-modal-overlay">

          <div className="cancel-modal">

            <div className="cancel-modal-icon">!</div>

            <h2>Cancel Appointment?</h2>

            <p>
              Are you sure you want to cancel this appointment?
              This action will update your appointment status.
            </p>

            <div className="cancel-modal-actions">

              <button
                className="keep-appointment-btn"
                onClick={() => {
                  setShowCancelModal(false)
                  setSelectedAppointmentId(null)
                }}
              >
                No, Keep It
              </button>

              <button
                className="confirm-cancel-btn"
                onClick={handleCancel}
              >
                Yes, Cancel
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  )
}

export default MyAppointments
