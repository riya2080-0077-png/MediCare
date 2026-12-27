
import { useState } from 'react'
import '../App.css'
import { Link } from 'react-router-dom'

function Register() {
  const [accountType, setAccountType] = useState('patient')

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Doctor fields
  const [specialization, setSpecialization] = useState('')
  const [qualification, setQualification] = useState('')
  const [experience, setExperience] = useState('')
  const [consultationFee, setConsultationFee] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    const isDoctor = accountType === 'doctor'

    const apiURL = isDoctor
      ? 'http://127.0.0.1:8000/api/doctors/register/'
      : 'http://127.0.0.1:8000/api/accounts/register/'

    const requestData = isDoctor
      ? {
          username,
          email,
          password,
          name: fullName,
          specialization,
          qualification,
          experience: Number(experience),
          consultation_fee: Number(consultationFee),
        }
      : {
          username,
          email,
          password,
          phone,
        }

    try {
      const response = await fetch(apiURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      })

      const data = await response.json()

      if (response.ok) {
        if (isDoctor) {
          alert('Doctor registration successful! Waiting for admin approval.')
        } else {
          alert('Patient registration successful!')
        }

        console.log(data)
      } else {
        alert('Registration failed! Please check your details.')
        console.log(data)
      }

    } catch (error) {
      console.log('Registration Error:', error)
      alert('Something went wrong!')
    }
  }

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
            <p>Choose your account type and enter your details.</p>
          </div>

          {/* Account Type Selection */}
          <div className="account-type-selection">

            <button
              type="button"
              className={`account-type-btn ${accountType === 'patient' ? 'active' : ''}`}
              onClick={() => setAccountType('patient')}
            >
              👤 Patient
            </button>

            <button
              type="button"
              className={`account-type-btn ${accountType === 'doctor' ? 'active' : ''}`}
              onClick={() => setAccountType('doctor')}
            >
              🩺 Doctor
            </button>

          </div>

          <form onSubmit={handleRegister}>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            {accountType === 'patient' ? (
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label>Specialization</label>
                  <input
                    type="text"
                    placeholder="e.g. Cardiologist"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Qualification</label>
                  <input
                    type="text"
                    placeholder="e.g. MBBS, MD"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Experience (Years)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Enter your experience"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Consultation Fee</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Enter consultation fee"
                    value={consultationFee}
                    onChange={(e) => setConsultationFee(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="register-submit">
              {accountType === 'doctor'
                ? 'Register as Doctor →'
                : 'Create My Account →'}
            </button>

          </form>

          {accountType === 'doctor' && (
            <p className="secure-text">
              ℹ️ Your Doctor account will need admin approval.
            </p>
          )}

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
