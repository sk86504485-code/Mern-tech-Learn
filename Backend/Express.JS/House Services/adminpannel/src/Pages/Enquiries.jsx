
import React, { useEffect, useState } from 'react';
import './CSS/Enquiries.css';
import axios from "axios"

const Enquiries = () => {

  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const fetchData=async()=>{
    try {
        const res= await axios.get('http://localhost:4000/api/contact/getall')
        console.log(res)
        const data= res.data.contact
        console.log(Array.isArray(data))
       if(Array.isArray(data)){
         setEnquiries(data)
       }
        
    } catch (error) {
        console.log(error)
    }
  }

  const updateStatus = async(id, status) => {
     /* setEnquiries(prev =>

        prev.map(item =>
            item._id === id ? { ...item, status } : item
        )
    );
    
    if (selected?._id === id) {
        setSelected(prev => ({ ...prev, status }));
    }*/
       
        const res= await axios.post(`http://localhost:4000/api/contact/status/${id}`,{"status": status})
        console.log(res);
        fetchData()
        
};


  const filteredEnquiries = enquiries.filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase());


    const matchStatus =
      filter === "All" || item.status === filter;

    return matchSearch && matchStatus;
});
 
 useEffect(()=>{
    fetchData()
    
  },[])
  return (
    <div className="enquiries-page">

      <div className="enquiry-heading">
        <div>
          <h2>Customer Enquiries</h2>
          <p>Manage customer questions and contact requests.</p>
        </div>
      </div>

      <div className="enquiry-stats">
        <div className="enquiry-stat">
          <span>Total Enquiries</span>
          <h2>{enquiries.length}</h2>
        </div>

        <div className="enquiry-stat">
          <span>New Enquiries</span>
          <h2>{enquiries.filter(e => e.status === "New").length}</h2>
        </div>

        <div className="enquiry-stat">
          <span>Read</span>
          <h2>{enquiries.filter(e => e.status === "Read").length}</h2>
        </div>

        <div className="enquiry-stat">
          <span>Replied</span>
          <h2>{enquiries.filter(e => e.status === "Replied").length}</h2>
        </div>
      </div>

      <div className="enquiry-card">

        <div className="enquiry-toolbar">
          <input
            type="text"
            placeholder="Search name, email or subject..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Enquiries</option>
            <option value="New">New</option>
            <option value="Read">Read</option>
            <option value="Replied">Replied</option>
          </select>
        </div>

        <div className="enquiry-table-wrapper">
          <table className="enquiry-table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Subject</th>
                <th>Phone</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEnquiries.map(item => (
                <tr key={item._id}>

                  <td>
                    <strong>{item.name}</strong>
                    <small>{item.email}</small>
                  </td>

                  <td>{item.subject}</td>

                  <td>{item.phone}</td>

                  <td>{item.createAt}</td>

                  <td>
                    <span className={`enquiry-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() =>{setSelected(item)}}
                    >
                      View
                    </button>
                  </td>

                </tr>
              ))}

              {filteredEnquiries.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-enquiry">
                    No enquiries found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Details Modal */}

      {selected && (
        <div className="enquiry-overlay" onClick={() => setSelected(null)}>

          <div
            className="enquiry-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="modal-heading">
              <div>
                <h3>Enquiry Details</h3>
                <p>Customer message information</p>
              </div>

              <button onClick={() => setSelected(null)}>
                ✕
              </button>
            </div>

            <div className="enquiry-details">

              <div>
                <label>Customer Name</label>
                <p>{selected.name}</p>
              </div>

              <div>
                <label>Email Address</label>
                <p>{selected.email}</p>
              </div>

              <div>
                <label>Phone Number</label>
                <p>{selected.phone}</p>
              </div>

              <div>
                <label>Subject</label>
                <p>{selected.subject}</p>
              </div>

              <div className="message-box">
                <label>Customer Message</label>
                <p>{selected.message}</p>
              </div>

              <div>
                <label>Received Date</label>
                <p>{selected.createAt}</p>
              </div>

              <div>
                <label>Update Status</label>

                <select
                  value={selected.status}
                  onChange={e =>
                    updateStatus(selected._id, e.target.value)
                  }
                >
                  <option value="New">New</option>
                  <option value="Read">Read</option>
                  <option value="Replied">Replied</option>
                </select>
              </div>

            </div>

            <div className="modal-footer">
              <button onClick={() => setSelected(null)}>
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Enquiries;
