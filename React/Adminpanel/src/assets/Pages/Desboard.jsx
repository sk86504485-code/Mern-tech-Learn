import React from 'react'
import './CSS/dashboard.css'
import DesboardLayout from '../../Components/DesboardLayout'
import { FaCartArrowDown } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import { FaProductHunt } from "react-icons/fa";
const Desboard = () => {
  return (
    <>
      <DesboardLayout>
        <div className="dashboard-card-outer">
          <div className="dashboard-card">
            <div className="dashboard-card-icon-outer">
              <div className="dashboard-card-icon">
                <FaCartArrowDown className='dashboard-icon' />
              </div>
            </div>
            <div className="dashboard-card-text">
              <h2>1000+</h2>
              <p>order completed</p>
            </div>
          </div>
          <div className="dashboard-card">
            <div className="dashboard-card-icon-outer">
              <div className="dashboard-card-icon">
                <FaUsers className='dashboard-icon'/>
              </div>
            </div>
            <div className="dashboard-card-text">
              <h2>900+</h2>
              <p>Users registered</p>
            </div>
          </div>
          <div className="dashboard-card">
            <div className="dashboard-card-icon-outer">
              <div className="dashboard-card-icon">
                <FaProductHunt className='dashboard-icon'/>
              </div>
            </div>
            <div className="dashboard-card-text">
              <h2>300+</h2>
              <p>Product listed</p>
            </div>
          </div>
          
        </div>




      </DesboardLayout>
    </>
  )
}

export default Desboard
