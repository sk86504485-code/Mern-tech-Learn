import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Table from 'react-bootstrap/Table';
import Modal from 'react-bootstrap/Modal';

const Home = () => {
  const [user ,setUser]=useState([])
  const [show, setShow]=useState(false)
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [phone,setPhone]=useState('')
  const [image,setImage]=useState(null)
  const [id,setId]=useState('')
  const [newShow,setNewShow]=useState(false)
  const fetchUser=async()=>{
    try{
      const res= await axios.get('http://localhost:4000/api/user/all')
      console.log(res.data.user)
      setUser(res.data.user)

    }catch(error){
      console.log(error)
    }
  }
  const handleDelete=async(id)=>{
    try {
       const res=await axios.delete(`http://localhost:4000/api/user/delete/${id}`)
       fetchUser()
       console.log(res);
       
    } catch (error) {
      console.log(error)
      
    }

  }
  const handleEdit=async(data)=>{
   setName(data.name)
   setEmail(data.email)
   setPhone(data.phone)
   setImage(data.image)
   setId(data._id)
   setShow(true)
  }
  const handleUpdate=async(id)=>{
  
    
    try {
      const formData= new FormData()
      formData.append('name',name)
      formData.append('email',email)
      formData.append('phone',phone)
      if(image){
        formData.append('image',image)
      }
      const fetchuser=await axios.put(`http://localhost:4000/api/user/update/${id}`, formData)
      console.log(fetchuser)
      fetchUser()
      setShow(false)
      
    } catch (error) {
      console.log(error)
      
    }

  }
  const handleAddUser=async()=>{
    setId('')
    setName('')
    setEmail('')
    setImage(null)
    setPhone('')
    setNewShow(true)
   

  }
  const handleSubmit=async()=>{
    try {
      const formData= new FormData()
    formData.append('name',name)
    formData.append('email',email)
    formData.append('phone',phone)
    formData.append('image',image)

    const res =await axios.post('http://localhost:4000/api/user/create' ,formData)
    console.log(res)
    fetchUser()
    setNewShow(false)
      
    } catch (error) {
      console.log(error)
      
    }

  }
  useEffect(()=>{
    fetchUser()
  },[])
  return (
    <>
    <h1>All Data Here</h1>
     <button onClick={handleAddUser}>Add new</button>
      <Table >
        <thead>
            <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Image</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {
              user.map((data,i)=>(
                <tr key={i}>
                  <th>{i+1}</th>
                  <th>{data.name}</th>
                  <th>{data.email}</th>
                  <th>{data.phone}</th>
                  <th> <img src={data.image} alt={data.name} width='50px'/> </th>
                  <th>
                    <button onClick={()=>handleDelete(data._id)}>Delete</button>
                    <button onClick={()=>handleEdit(data)}>Edit</button>
                  </th>
                </tr>
              ))
            }
        </tbody>
      </Table>
      <Modal show={show}>
        <Modal.Header>
          <h1>Upadate User</h1>
        </Modal.Header>
        <Modal.Body>
          <input type="text" name='name' value={name} onChange={(e)=>setName(e.target.value)} /> <br /><br /><br />
          <input type="email" name='email' value={email} onChange={(e)=>setEmail(e.target.value)} /><br /><br /><br />
          <input type="number" name='phone'value={phone} onChange={(e)=>setPhone(e.target.value)} /><br /><br /><br />
          <input type="file" onChange={(e)=>setImage(e.target.files[0])} /> <br /><br />
          <button onClick={()=>handleUpdate(id)}>Update</button>
         
        </Modal.Body>
        <Modal.Footer>
          <button onClick={()=>setShow(false)}>Close</button>
        </Modal.Footer>
      </Modal>
      
      <Modal show={newShow}>
        <Modal.Header>
          <h1>Add User</h1>
        </Modal.Header>
        <Modal.Body>
 <input type="text" name='name'    placeholder='Enter your name'  onChange={(e)=>setName(e.target.value)} /> <br /><br /><br />
          <input type="email" name='email'  placeholder='Enter your email' onChange={(e)=>setEmail(e.target.value)} /><br /><br /><br />
          <input type="number" name='phone' placeholder='Enter your phone' onChange={(e)=>setPhone(e.target.value)} /><br /><br /><br />
          <input type="file" onChange={(e)=>setImage(e.target.files[0])} /> <br /><br />
          <button onClick={handleSubmit}>Update</button>
         
        </Modal.Body>
        <Modal.Footer>
          <button onClick={()=>setNewShow(false)}>Close</button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Home
