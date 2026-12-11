
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleLogin = async () => {
        if (!email || !password) {
            alert('Please enter email and password')
            return
        }

        try {
            setLoading(true)

            const res = await axios.post(
                'http://localhost:4000/api/user/login',
                { email, password }
            )

            localStorage.setItem('token', res.data.token)

            navigate('/profile')

        } catch (error) {
            console.log(error)
            alert(error.response?.data?.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <div className="login-icon">
                    <span>✦</span>
                </div>

                <h1>Welcome Back!</h1>
                <p className="login-subtitle">
                    Login to continue your journey.
                </p>

                <div className="input-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    className="login-btn"
                    onClick={handleLogin}
                    disabled={loading}
                >
                    {loading ? 'Logging in...' : 'Login'}
                    <span>→</span>
                </button>

                <p className="signup-text">
                    Don't have an account?
                    <span onClick={() => navigate('/register')}>
                        Sign Up
                    </span>
                </p>

            </div>
        </div>
    )
}

export default Login
