
import './App.css'

function App() {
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

        <button className="login-btn">Login</button>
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

          <button className="primary-btn">
            Find a Doctor
          </button>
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

export default App
