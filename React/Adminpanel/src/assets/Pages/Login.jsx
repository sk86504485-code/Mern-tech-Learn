import React, { useState } from 'react'
import './CSS/Login.css'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () => {
    const [email ,setEmail]=useState()
    const [password, setPassword]=useState()
    const currectEmail="vinay@gmail.com"
    const currectPassword="1234"
    const navigate= useNavigate()

    const handleLogin=()=>{
        if(email===currectEmail && password===currectPassword){
            toast.success("Login successfully viany")
          setTimeout(()=>{
           navigate('/dashboard')
          },3000)
        }
        
         else{
            toast.error("invalid Email or password")

        }
        
        
    }
  return (
    <>
      <div className="login-container">
        <div className="login-card">
            {/*left */}
            <div className="login-left">
                <div className="brand">
                    <div className="brand-icon">A</div>
                    <h2>Admin <span>panel</span></h2>
                </div>

                <div className="welcome">
                    <span>ADMINISTRATAR</span>
                    <h1>Manage your <br />Business smarter</h1>
                    <p>Wellcome to adminiotration portal . 
                        manage user ,monitor activities and control your entire  plateform from  one plateform
                    </p>
                    <div className="feature">
                        <div> ✔ &nbsp; Complete dashboard control</div>
                        <div> ✔ &nbsp; Complete dashboard control</div>
                        <div> ✔ &nbsp; Complete dashboard control</div>
                        <div> ✔ &nbsp; Complete dashboard control</div>
                    </div>
                    <div className="left-footer">
                        <span>🔒</span>
                        <p>Secure access for auth adminiotration</p>
                    </div>
                </div>
            </div>

            <div className="login-right">
                <div className="form-heading">
                    <span>Admin portal</span>
                    <h2>Welcome back !</h2>
                    <p>Sing in access your admin dashboard</p>
                </div>
                <div className="form-box">
                    <div className="form-group">
                        <label htmlFor="email">Email Adddress</label>
                        <div className="input-box">
                            <input type="email" id='email' placeholder='admin@example.com' onChange={(e)=>setEmail(e.target.value)} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="passwoord">Password</label>
                        <div className="input-box">
                            <input type="password" id='password' placeholder='Enter your password' onChange={(e)=>setPassword(e.target.value)}/>
                        </div>
                    </div>
                    <button className='login-btn' onClick={handleLogin}>Sign In to Dashboard</button>
                </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default Login
