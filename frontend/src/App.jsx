
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Register from './pages/Register'
import Login from './pages/Login'
import PatientDashboard from './pages/PatientDashboard'
import MyAppointments from './pages/MyAppointments'
import FindDoctors from './pages/FindDoctors'
import BookAppointment from './pages/BookAppointment'
import DoctorDashboard from './pages/DoctorDashboard'

function Home() {
  return (
    <>
      <nav className="navbar">
        <h2 className="logo">MediCare</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#doctors">Doctors</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-auth">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="login-btn">Register</Link>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <h1>
            Your Health,
            <br />
            Our Priority.
          </h1>

          <p>
            Book appointments with trusted doctors easily.
            Your healthcare journey starts here.
          </p>

          <Link to="/find-doctors" className="primary-btn">
            Find a Doctor
          </Link>
        </div>
      </section>

      <section className="doctors-section" id="doctors">
        <h2>Our Doctors</h2>
        <p>Meet our experienced healthcare professionals.</p>

        <div className="doctor-container">
          <div className="doctor-card">
            <h3>Dr. Sarah Johnson</h3>
            <p>Cardiologist</p>
            <p>Experience: 8 Years</p>
            <button className="primary-btn">Book Appointment</button>
          </div>

          <div className="doctor-card">
            <h3>Dr. Michael Smith</h3>
            <p>Dermatologist</p>
            <p>Experience: 6 Years</p>
            <button className="primary-btn">Book Appointment</button>
          </div>

          <div className="doctor-card">
            <h3>Dr. Emily Brown</h3>
            <p>Neurologist</p>
            <p>Experience: 10 Years</p>
            <button className="primary-btn">Book Appointment</button>
          </div>
        </div>
      </section>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/find-doctors" element={<FindDoctors />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
