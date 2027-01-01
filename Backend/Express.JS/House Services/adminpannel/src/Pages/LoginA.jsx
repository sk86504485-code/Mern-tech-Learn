
import React, { useState } from "react";
import "./CSS/Login.css";
import { MdOutlineSecurity } from "react-icons/md";
import axios from 'axios'
import{ useNavigate }from 'react-router-dom';

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "admin",
  });
  const Navigate=useNavigate();


 {/* const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };*/}
  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }
  const handleSubmit = async(e) => {
    e.preventDefault();

 
 
      try{
        const LoginData= await axios.post('http://localhost:4000/api/user/login',formData)
      console.log(LoginData);
      localStorage.setItem( "token",LoginData.data.token)
      Navigate('/', {replace:true})
      
      }catch(error){
        console.log(error);
        
      }
      
    
  };

  return (
    <div className="kam-login-page">
      <div className="kam-login-header">
        <div className="kam-login-brand">
          {/* Apni logo image yahan lagayein */}
          <img
            src="./logo.webp"
            alt="Kamptora Logo"
            className="kam-login-logo"
          />

          <div>
            <h2>Kamptora</h2>
            <span>HOME SERVICES</span>
          </div>
        </div>

        <span className="kam-portal-badge">ADMIN PORTAL</span>
      </div>

      <div className="kam-login-wrapper">
        <div className="kam-login-icon">
          <MdOutlineSecurity className=" text-[30px]"/>
        </div>

        <div className="kam-login-heading">
          <h1>Admin Login</h1>
          <p>
            Welcome back! Sign in to manage your platform.
          </p>
        </div>

        <div className="kam-login-card">
          <form onSubmit={handleSubmit}>
            <div className="kam-form-group">
              <label htmlFor="admin-email">Email Address</label>

              <div className="kam-input-box">
                <span className="kam-input-icon">✉</span>
                <input
                  type="email"
                  id="admin-email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="kam-form-group">
              <label htmlFor="admin-password">Password</label>

              <div className="kam-input-box">
                <span className="kam-input-icon">🔒</span>

                <input
                  type={showPassword ? "text" : "password"}
                  id="admin-password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="kam-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="kam-login-options">
              <label className="kam-remember">
                <input
                  type="checkbox"
                  name="remember"
                  className="text-[18px]"
                />
                Remember me
              </label>

            
            </div>

            <button type="submit" className="kam-login-button">
              Login
              <span>→</span>
            </button>
          </form>

          <div className="kam-login-security">
            <span>✓</span>
            Protected Admin Access
          </div>
        </div>

        <div className="kam-login-footer">
          <p>© 2026 Kamptora Home Services</p>
          <div>
            <a href="/privacy-policy">Privacy</a>
            <span>•</span>
            <a href="/terms">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
