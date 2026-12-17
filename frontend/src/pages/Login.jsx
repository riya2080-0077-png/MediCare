
import '../App.css'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className="register-page">

      <div className="register-left">
        <div className="register-brand">
          <span className="brand-icon">✚</span>
          <span>MediCare</span>
        </div>

        <div className="register-welcome">
          <span className="welcome-tag">WELCOME BACK</span>

          <h1>
            Your Health,
            <br />
            Our Priority.
          </h1>

          <p>
            Welcome back to MediCare. Login to manage your
            appointments and stay connected with trusted
            healthcare professionals.
          </p>

          <div className="welcome-features">
            <div>✓ Book doctor appointments</div>
            <div>✓ Manage your appointments</div>
            <div>✓ Access your healthcare dashboard</div>
          </div>
        </div>

        <p className="left-footer">
          © 2026 MediCare. All rights reserved.
        </p>
      </div>

      <div className="register-right">
        <div className="register-card">

          <div className="register-heading">
            <span className="form-tag">WELCOME BACK</span>
            <h2>Login to Your Account</h2>
            <p>Enter your credentials to access your account.</p>
          </div>

          <form>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="register-submit">
              Login to MediCare →
            </button>
          </form>

          <div className="register-bottom">
            <p>
               Don't have an account? <Link to="/register">Register</Link>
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

export default Login
