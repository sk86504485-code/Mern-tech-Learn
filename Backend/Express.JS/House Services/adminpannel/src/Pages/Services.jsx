
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CSS/Services.css";
import ServiceCard from "../Components/ServiceCart";

const Services = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [allServices,setAllServices]=useState([])
  

  const [data, setData] = useState({
    name: "",
    description: "",
    image: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files[0];
      if (file) {
        setData({ ...data, image: file });
        setPreview(URL.createObjectURL(file));
      }
    } else {
      setData({ ...data, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.image) {
      alert("Please select a service image");
      return;
    }

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("des", data.description);
    formData.append("image", data.image);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:4000/api/category/create",
        formData
      );
    fetchServices()
      console.log(response)

      setData({
        name: "",
        description: "",
        image: null
      });

      setPreview(null);
      setShowModal(false);

    } catch (error) {
      console.error(error);
     
    } finally {
      setLoading(false);
    }
  };
  const fetchServices=async()=>{
    try {
        const res= await axios.get('http://localhost:4000/api/category/getAll')
        const data= res.data.category
        console.log(data)
    setAllServices(data)
        
    } catch (error) {
        console.log(error)
    }
  }
  useEffect(()=>{
    fetchServices()
    console.log(allServices)
  },[])

  return (
    <div className="services-page">

      <div className="services-header">
        <div>
          <h2>Manage Services</h2>
          <p>Add and manage your home services.</p>
        </div>

        <button
          className="add-service-btn"
          onClick={() => setShowModal(true)}
        >
          + Add New Service
        </button>
      </div>
       <div className=" flex flex-wrap items-center justify-center gap-[20px]">

      {
        allServices.map((s,i)=>(
           
            <ServiceCard
            key={i}
            service={s}
            fetchServices={fetchServices}
            />
            
        ))
}
       </div>

      {/* Add Service Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="service-modal">

            <div className="modal-header">
              <div>
                <h2>Add New Service</h2>
                <p>Enter service details below.</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Service Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter service name"
                value={data.name}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Enter service description"
                value={data.description}
                onChange={handleChange}
                rows="4"
                required
              />

              <label>Service Image</label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                required
              />

              {preview && (
                <div className="image-preview">
                  <img src={preview} alt="Service Preview" />
                </div>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Service"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
     

    </div>
  );
};

export default Services;
