
import { useState } from 'react'
import '../App.css'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/accounts/login/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username,
            password: password,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('token', data.token)

        setShowSuccess(true)

        setTimeout(() => {
          if (data.role === 'patient') {
            navigate('/patient-dashboard')
          } else if (data.role === 'doctor') {
            navigate('/doctor-dashboard')
          } else {
            alert('Unknown account role.')
          }
        }, 1200)

      } else {
        alert(data.error || 'Invalid username or password!')
      }

    } catch (error) {
      console.log('Error:', error)
      alert('Something went wrong!')
    }
  }

  return (
    <div className="register-page">

      {showSuccess && (
        <div className="success-overlay">
          <div className="success-popup">
            <div className="success-icon">✓</div>
            <h2>Login Successful!</h2>
            <p>Welcome back to MediCare.</p>
            <span>Redirecting to your dashboard...</span>
          </div>
        </div>
      )}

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

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
