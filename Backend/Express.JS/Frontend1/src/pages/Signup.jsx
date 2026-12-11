
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Signup.css'

const Signup = () => {

    const [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
        password: ""
    })

    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!data.name || !data.email || !data.phone || !data.password) {
            alert('Please fill all fields')
            return
        }

        try {
            setLoading(true)

            const res = await axios.post(
                'http://localhost:4000/api/user/createuser',
                data
            )

            console.log(res.data)
            alert('Account created successfully!')

            navigate('/login')

        } catch (error) {
            console.log(error)
            alert(error.response?.data?.message || 'Signup failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="signup-container">

            <div className="signup-card">

                <div className="signup-icon">
                    ✦
                </div>

                <h1>Create Account</h1>

                <p className="signup-subtitle">
                    Join us today! Create your account.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="signup-input-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={data.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="signup-input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={data.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="signup-input-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={data.phone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="signup-input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={data.password}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="signup-btn"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                        <span>→</span>
                    </button>

                </form>

                <p className="signup-login-text">
                    Already have an account?
                    <span onClick={() => navigate('/login')}>
                        Login
                    </span>
                </p>

            </div>

        </div>
    )
}

export default Signup
