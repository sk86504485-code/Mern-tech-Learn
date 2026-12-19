
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import './FullProduct.css';

const FullProduct = () => {
  const location = useLocation();
  const id = location.state?.id || location.state;

  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  const fetchSingleProduct = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `http://localhost:4000/api/file/get-single/${id}`
      );

      console.log(res.data);

      setProduct(res.data.fileSingleProduct);
      console.log(product);
      
      setSelectedImage(0);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchSingleProduct();
    }
  }, [id]);

  if (loading) {
    return <div className="product-loading">Loading Product...</div>;
  }

  if (!product) {
    return <div className="product-loading">Product Not Found</div>;
  }

  const images = product.images || [];

  return (
    <div className="full-product-page">

      <div className="product-details-container">

        {/* LEFT SIDE - IMAGES */}
        <div className="product-gallery">

          <div className="thumbnail-list">
            {images.map((img, index) => (
              <div
                className={`thumbnail ${
                  selectedImage === index ? 'active' : ''
                }`}
                key={index}
                onClick={() => setSelectedImage(index)}
              >
                <img
                  src={`http://localhost:4000/uploades/${img}`}
                  alt={`Product ${index + 1}`}
                />
              </div>
            ))}
          </div>

          <div className="main-product-image">
            {images.length > 0 ? (
              <img
                src={`http://localhost:4000/uploades/${images[selectedImage]}`}
                alt={product.title}
              />
            ) : (
              <div className="no-image">No Image Available</div>
            )}
          </div>

        </div>

        {/* RIGHT SIDE - PRODUCT DETAILS */}
        <div className="product-information">

          <span className="product-category">
            PRODUCT DETAILS
          </span>

          <h1>{product.title}</h1>

          <div className="product-divider"></div>

          <h3>Description</h3>

          <p className="product-description">
            {product.description || 'No description available.'}
          </p>

          <div className="product-price-box">
            <span className="price-heading">Our Price</span>

            <div className="price">
              ₹{product.price}
            </div>

            <span className="tax-info">
              Inclusive of all taxes
            </span>
          </div>

          <div className="product-meta">
            <div>
              <span>Product ID</span>
              <strong>{product._id}</strong>
            </div>

            <div>
              <span>Available Images</span>
              <strong>{images.length} Images</strong>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default FullProduct;
