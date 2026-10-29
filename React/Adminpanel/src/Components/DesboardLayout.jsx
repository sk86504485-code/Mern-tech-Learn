import React from 'react'
import './CSS/dashboard.css'
import { NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { MdAccountCircle } from "react-icons/md";

const DesboardLayout = ({children}) => {
  const navigate=useNavigate()
  const  handlelogout=()=>{
    toast.success("Successfull logout")
    setTimeout(()=>{
      navigate('/')
    },1000)

  }
  return (
    <>
    <div className="dashboardlayout-container">
      <div className="sidebar">
        <div className="logo">
          <span>AD</span>
          <h1>Dashboard</h1>
        </div>
        <div className="sidebar-link">
          <ul>
            <NavLink to='/dashboard'  className={({isActive})=>` navlink  ${isActive ? "active": ""} `}>Dashboard</NavLink>
            <NavLink to='/products' className={({isActive})=>` navlink  ${isActive ? "active": ""} `}>Products</NavLink>
            <NavLink to='/users'  className={({isActive})=>` navlink  ${isActive ? "active": ""} `}>Users</NavLink>
            <NavLink to='/orders' className={({isActive})=>` navlink  ${isActive ? "active": ""} `}>Orders</NavLink>
            <NavLink to='/contact'  className={({isActive})=>` navlink  ${isActive ? "active": ""} `}>Contact</NavLink>
          </ul>
        </div>
          <div className="dashboard-logout">
            <button onClick={handlelogout}>Logout</button>
          </div>
        <div className="manu">

        </div>
      </div>
        <div className="main">
          <div className="header">
            <h3>Welcome back! Admin </h3>
            <div className='admin-abtar'>
              <h1><MdAccountCircle /></h1>
            <p>Admin</p>
            </div>
          </div>
          <div className="contant">
            {children}
          </div>
        </div>
    </div>

      
    </>
  )
}

export default DesboardLayout
