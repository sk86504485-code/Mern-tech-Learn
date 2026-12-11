
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Profile.css'
import Modal from 'react-bootstrap/Modal';
//import 'bootstrap/dist/css/bootstrap.min.css';
import { errors } from './../../node_modules/@swc/helpers/scripts/errors';

const Profile = () => {

    const [User, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [show ,setShow]=useState(false)
    const [formData, setFromData]=useState('')
    const [editId,setEditId]=useState('')

    const navigate = useNavigate()

    const fetchUser = async () => {
        try {
            const res = await axios.get(
                'http://localhost:4000/api/user/get-single',
                {
                    headers: {
                        Authorization: localStorage.getItem('token')
                    }
                }
            )

            console.log(res.data)
            setUser(res.data.user)

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUser()
    }, [])
   const handleUpdate=async()=>{
    try {
        const res= await axios.put('http://localhost:4000/api/user/updateuser',formData,
      {headers:{
        Authorization:localStorage.getItem('token')

        }}
    )
    console.log(res)
    fetchUser()
    setShow(false)
        
    } catch (error) {
        console.log(error)
        
    }

   }
   const handleDelete= async()=>{
    try{
        const res= await axios.delete('http://localhost:4000/api/user/delete',{
            headers:{
                Authorization:localStorage.getItem('token')
            }
        })
        window.location.href='/login'
        console.log(res)
    }catch(errors){
        console.log(errors)
    }
   }
    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    if (loading) {
        return <div className="profile-loading">Loading Profile...</div>
    }

    if (!User) {
        return (
            <div className="profile-loading">
                User not found or session expired.
                <button  onClick={() => navigate('/login')}>Login</button>
            </div>
        )
    }
  
    const handleChnage=(e)=>{
        setFromData({...formData ,[e.target.name]:e.target.value})
    }
    const handleEdit=()=>{
        setFromData({
            name:User.name || "",
            email:User.email || "",
            phone:User.phone||""
        })
        setShow(true)
    }

    return (
        <>
       <div className="profile-container">

            <nav className="profile-navbar">
                <h2>MyDashboard</h2>
                <button onClick={handleLogout}>Logout ↗</button>
                
                <button onClick={handleEdit} >Edit</button>
                <button onClick={handleDelete} >Delete</button>
                
            </nav>

            <div className="profile-content">

                <div className="profile-header">
                    <div className="profile-avatar">
                        {User.name?.charAt(0).toUpperCase()}
                    </div>

                    <h1>{User.name}</h1>
                    <p>{User.email}</p>

                    <span className="profile-badge">
                        ✦ Active Member
                    </span>
                   
                </div>

                <div className="profile-details">

                    <h2>Personal Information</h2>
                    <p className="details-subtitle">
                        Your account information
                    </p>

                    <div className="details-grid">

                        <div className="detail-box">
                            <span>👤 Full Name</span>
                            <h3>{User.name}</h3>
                        </div>

                        <div className="detail-box">
                            <span>✉ Email Address</span>
                            <h3>{User.email}</h3>
                        </div>

                        <div className="detail-box">
                            <span>📱 Phone Number</span>
                            <h3>{User.phone}</h3>
                        </div>

                        <div className="detail-box">
                            <span>🔐 Account Status</span>
                            <h3>Logged In</h3>
                        </div>

                    </div>

                </div>

            </div>
        </div>
         <Modal show={show}>
            <Modal.Header>
                <h1>Edit your Profile</h1>
            </Modal.Header>
            <Modal.Body>
                <input type="text" name='name' placeholder='Enter your name' value={formData.name} onChange={handleChnage}/> <br /><br />
                <input type="email" name='email' placeholder='Enter your email' value={formData.email}onChange={handleChnage} /> <br /> <br />
                <input type="number" name='phone' placeholder='Enter your Phone'  value={formData.phone}onChange={handleChnage}/><br /> <br />
                <button onClick={handleUpdate}>Submit</button>
            </Modal.Body>
            <Modal.Footer>
                <button onClick={()=>setShow(false)}>Close</button>
            </Modal.Footer>
        </Modal>
         </>
            

    )
}

export default Profile
