
import React, { useEffect, useState } from 'react';
import './CSS/Review.css';
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify';

const Review = () => {
  const [reviews, setReviews] = useState([]);
/*{
  _id: 1,
  name: "Rahul Sharma",
  email: "rahul@gmail.com",
  rating: 5,
  message: "Excellent service! The staff was professional and completed the work on time.",
  date: "28 Dec 2026",
  status: "Approved"
},
{
  _id: 2,
  name: "Priya Singh",
  email: "priya@gmail.com",
  rating: 4,
  message: "Good experience. Service quality was nice, but the response could be faster.",
  date: "27 Dec 2026",
  status: "Pending"
},
{
  _id: 3,
  name: "Amit Kumar",
  email: "amit@gmail.com",
  rating: 3,
  message: "Average service. There is room for improvement.",
  date: "25 Dec 2026",
  status: "Pending"
}*/

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const fetchReview=async()=>{
    try {
        const res=await axios.get('http://localhost:4000/api/review/getalladmin')
        console.log(res);
        setReviews(res.data.reviews)
        
        
    } catch (error) {
        console.log(error);
        
    }
  }

  const updateStatus = async(id, status) => {
    try {
        const res = await axios.put(`http://localhost:4000/api/review/update/${id}`,{"status": status})
        toast.success(res.data.message)
        fetchReview()
        
    } catch (error) {
        console.log(error)
    }
    
  };

  const deleteReview = async(id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
         console.log(id);
     try {
           const res= await axios.delete(`http://localhost:4000/api/review/delete/${id}`)
            toast.success(res.data.message)
            fetchReview()
            setSelected(null)
           
            
 
     } catch (error) {
        console.log(error);
        
        toast.error("Server Error")
     }
    }
  };

  const filteredReviews = reviews.filter(item => {
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.message.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "All" || item.status === filter;

    return matchSearch && matchFilter;
  });

  const averageRating = reviews.length
    ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length).toFixed(1)
    : "0.0";


    useEffect(()=>{
        fetchReview()
    },[])
  return (
    <div className="review-page">
        <ToastContainer
        position='top-right'
        autoClose={3000}
        theme='light'
        />

      <div className="review-heading">
        <div>
          <h2>Customer Reviews</h2>
          <p>Manage and monitor customer feedback.</p>
        </div>
      </div>

      {/* Statistics */}

      <div className="review-stats">

        <div className="review-stat">
          <span>Total Reviews</span>
          <h2>{reviews.length}</h2>
        </div>

        <div className="review-stat">
          <span>Average Rating</span>
          <h2>⭐ {averageRating}</h2>
        </div>

        <div className="review-stat">
          <span>Approved</span>
          <h2>{reviews.filter(r => r.status === "Approved").length}</h2>
        </div>

        <div className="review-stat">
          <span>Pending</span>
          <h2>{reviews.filter(r => r.status === "Pending").length}</h2>
        </div>

      </div>

      {/* Review Table */}

      <div className="review-card">

        <div className="review-toolbar">

          <input
            type="text"
            placeholder="Search customer or review..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Reviews</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

        <div className="review-table-wrapper">

          <table className="review-table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Rating</th>
                <th>Review</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredReviews.map(item => (
                <tr key={item._id}>

                  <td>
                    <strong>{item.name}</strong>
                    
                  </td>

                  <td className="review-stars">
                    {"★".repeat(item.rating)}
                    <span>{"☆".repeat(5 - item.rating)}</span>
                  </td>

                  <td className="review-message">
                    {item.review}
                  </td>

                  <td>{item.createAt}</td>

                  <td>
                    <span className={`review-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="review-view-btn"
                      onClick={() => setSelected(item)}
                    >
                      View
                    </button>
                  </td>

                </tr>
              ))}

              {filteredReviews.length === 0 && (
                <tr>
                  <td colSpan="6" className="review-empty">
                    No reviews found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Review Details Modal */}

      {selected && (
        <div
          className="review-overlay"
          onClick={() => setSelected(null)}
        >

          <div
            className="review-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="review-modal-heading">
              <div>
                <h3>Review Details</h3>
                <p>Customer feedback information</p>
              </div>

              <button onClick={() => setSelected(null)}>✕</button>
            </div>

            <div className="review-details">

              <div>
                <label>Customer Name</label>
                <p>{selected.name}</p>
              </div>

              <div>
                <label>Email Address</label>
                <p>{selected.email}</p>
              </div>

              <div>
                <label>Rating</label>
                <p className="review-stars">
                  {"★".repeat(selected.rating)}
                  <span>{"☆".repeat(5 - selected.rating)}</span>
                </p>
              </div>

              <div>
                <label>Received Date</label>
                <p>{selected.date}</p>
              </div>

              <div className="review-full-message">
                <label>Customer Review</label>
                <p>{selected.message}</p>
              </div>

              <div>
                <label>Update Status</label>

                <select
                  value={selected.status}
                  onChange={e =>
                    updateStatus(selected._id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>

              </div>

            </div>

            <div className="review-modal-footer">

              <button
                className="review-delete-btn"
                onClick={() => deleteReview(selected._id)}
              >
                Delete Review
              </button>

              <button
                className="review-close-btn"
                onClick={() => setSelected(null)}
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Review;

