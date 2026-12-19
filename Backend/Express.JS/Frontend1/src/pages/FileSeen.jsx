
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './FileSeen.css';
import { useNavigate } from 'react-router-dom';

const FileSeen = () => {
  const [fileSeen, setFileSeen] = useState([]);

  const getProduct = async () => {
    try {
      const res = await axios.get(
        'http://localhost:4000/api/file/git-all'
      );
      setFileSeen(res.data.fileproduct);
    } catch (error) {
      console.log(error);
    }
  };
  const navigate=useNavigate()
  const handleView= async(id)=>{
    try {
      navigate('/fullproduct',{state:id})
      
    } catch(error) {
       console.log(error);
    }
     
      
      
    
  }

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div className="products-section">
      <div className="products-header">
        <div>
          <span className="section-tag">OUR COLLECTION</span>
          <h1>Explore Products</h1>
          <p>Discover products selected just for you.</p>
        </div>

        <span className="product-count">
          {fileSeen.length} Products
        </span>
      </div>

      <div className="product-grid">
        {fileSeen.map((p) => (
          <div className="product-card" key={p._id}>
            <div className="product-image">
              <img
                src={`http://localhost:4000/uploades/${p.images?.[0]}`}
                alt={p.title}
              />
              <span className="image-badge">Product</span>
            </div>

            <div className="product-info">
              <h3>{p.title}</h3>

              <div className="product-price">
                <span>₹{p.price}</span>
              </div>

              <button className="view-btn" onClick={()=>handleView(p._id)}>
                View Details <span>→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileSeen;
