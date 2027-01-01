
import React, {  useState } from "react";
import './CSS/ServicesCard.css'
import axios from 'axios'
import Modal from 'react-bootstrap/Modal';


const ServiceCard = ({ service,fetchServices }) => {
    const [id,setId]=useState('')
    const [showModal, setShowModal]=useState(false)
    const [name ,setName]=useState('')
    const [des ,setDes]=useState('')
    const [image ,setImage]=useState(null)
   
   

    const handleDelete=async(id)=>{
      
        const res= await axios.delete(`http://localhost:4000/api/category/delete/${id}`)
        console.log(res);
        fetchServices()
        
    }
    const handleSubmit=async(e)=>{
      e.preventDefault()
       
      console.log(id)
      
      try {
          const formData= new FormData()
          formData.append("name",name)
          formData.append("des",des)
          formData.append("image",image)
          const res= await axios.put(`http://localhost:4000/api/category/update/${id}`, formData)
          console.log(res);
        
          setShowModal(false)
          fetchServices()
        } catch (error) {
           console.log(error)
        }
    }
    const handleEdit=(id)=>{
        setShowModal(true);
        setName(service.name)
        setDes(service.des)
        setId(id)
        
    }
   
   
  return (
    <>
    <div className="service-card">
      <img
        src={service.image}
        alt={service.name}
        className="service-image"
      />
      <h3>{service.name}</h3>
      <p>{service.des}</p>

      <div className="service-buttons">
        <button className="edit-btn" onClick={()=>handleEdit(service._id)} >Edit</button>
        <button className="delete-btn"onClick={()=>handleDelete(service._id)}>Delete</button>
      </div>
    </div>
     {/* Edit service Modal */}
     <Modal show={showModal}>
      <Modal.Header>
        <h1>Update Service</h1>
      </Modal.Header>
      <Modal.Body>
        <form>
          <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className="border w-full modalImage " name={name} />
         <textarea name={des} value={des} onChange={(e)=>setDes(e.target.value)} className="border w-full  modalImage textdes" ></textarea>
         <input  type="file" name={des} onChange={(e)=>setImage(e.target.files[0])} className="border w-full modalImage " />
         <button className="border modalbtn bg-emerald-700 text-white" onClick={handleSubmit}>Update</button>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <button className="border modalbtn bg-emerald-700 text-white" onClick={()=>setShowModal(false)}>Close</button>
        
      </Modal.Footer>
     </Modal>
      
      </>
  );
};

export default ServiceCard;
