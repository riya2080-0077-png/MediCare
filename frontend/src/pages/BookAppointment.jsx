
import { useState, useEffect } from 'react'

function BookAppointment() {
  const [doctors, setDoctors] = useState([])
  const [doctor, setDoctor] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')
  const [reason, setReason] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/doctors/'
        )

        const data = await response.json()

        if (response.ok) {
          setDoctors(data)
        }
      } catch (error) {
        console.log('Doctors Error:', error)
      }
    }

    fetchDoctors()
  }, [])

  const handleBooking = async (e) => {
    e.preventDefault()

    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/appointments/book/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${token}`,
          },
          body: JSON.stringify({
            doctor: Number(doctor),
            appointment_date: appointmentDate,
            appointment_time: appointmentTime,
            reason: reason,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setShowSuccess(true)

        setDoctor('')
        setAppointmentDate('')
        setAppointmentTime('')
        setReason('')
      } else {
        alert(JSON.stringify(data))
      }
    } catch (error) {
      console.log('Booking Error:', error)
      alert('Something went wrong!')
    }
  }

  return (
    <div className="booking-page">
      <h1>Book Appointment</h1>
      <p>Choose your doctor and appointment details.</p>

      <form onSubmit={handleBooking} className="booking-form">
        <label>Select Doctor</label>
        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          required
        >
          <option value="">Choose a doctor</option>

          {doctors.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} - {item.specialization}
            </option>
          ))}
        </select>

        <br /><br />

        <label>Appointment Date</label>
        <input
          type="date"
          value={appointmentDate}
          onChange={(e) => setAppointmentDate(e.target.value)}
          min={new Date().toLocaleDateString('en-CA')}
          required
        />

        <br /><br />

        <label>Appointment Time</label>
        <input
          type="time"
          value={appointmentTime}
          onChange={(e) => setAppointmentTime(e.target.value)}
          required
        />

        <br /><br />

        <label>Reason for Appointment</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Write your reason..."
          required
        />

        <br /><br />

        <button type="submit">
          Book Appointment
        </button>
      </form>

      {showSuccess && (
        <div className="success-overlay">
          <div className="success-modal">
            <div className="success-icon">✓</div>

            <h2>Appointment Booked!</h2>

            <p>
              Your appointment has been successfully submitted.
              You can check your appointment status in your dashboard.
            </p>

            <button
              className="success-close-btn"
              onClick={() => setShowSuccess(false)}
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookAppointment
