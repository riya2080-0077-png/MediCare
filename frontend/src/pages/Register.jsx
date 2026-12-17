
import '../App.css'
import { Link } from 'react-router-dom'

function Register() {
  return (
    <div className="register-page">

      <div className="register-left">
        <div className="register-brand">
          <span className="brand-icon">✚</span>
          <span>MediCare</span>
        </div>

        <div className="register-welcome">
          <span className="welcome-tag">YOUR HEALTH, OUR PRIORITY</span>

          <h1>
            Better Health,
            <br />
            Better Life.
          </h1>

          <p>
            Join MediCare and connect with trusted healthcare
            professionals. Your journey towards better health
            starts here.
          </p>

          <div className="welcome-features">
            <div>✓ Easy doctor appointments</div>
            <div>✓ Trusted healthcare professionals</div>
            <div>✓ Manage your health in one place</div>
          </div>
        </div>

        <p className="left-footer">
          © 2026 MediCare. All rights reserved.
        </p>
      </div>

      <div className="register-right">
        <div className="register-card">

          <div className="register-heading">
            <span className="form-tag">GET STARTED</span>
            <h2>Create Account</h2>
            <p>Enter your details to create your MediCare account.</p>
          </div>

          <form>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Choose a username"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                required
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                required
              />
            </div>

            <button type="submit" className="register-submit">
              Create My Account →
            </button>
          </form>

          <div className="register-bottom">
  <p>
    Already have an account? <Link to="/login">Login</Link>
  </p>
  <p className="secure-text">
    🔒 Your information is kept secure.
  </p>
</div>

        </div>
      </div>

    </div>
  )
}

export default Register
