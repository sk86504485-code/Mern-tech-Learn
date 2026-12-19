
import React, { useState } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    age: "",
    phone: "",
    gender: "",
    father: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setData((prev) => ({ ...prev, image: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value !== null) {
        formData.append(key, value);
      }
    });

    try {
      const res = await axios.post(
        "http://localhost:3000/api/form",
        formData
      );

      alert("Registration Successful!");
      console.log(res.data);

      setData({
        name: "",
        email: "",
        age: "",
        phone: "",
        gender: "",
        father: "",
        image: null,
      });

      setPreview(null);
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Registration Failed!");
    }
  };

  return (
    <div className="page-container">
      <div className="form-container">

        <div className="form-header">
          <div className="logo">🎓</div>
          <h1>Student Registration Form</h1>
          <p>Fill in your details to register</p>
        </div>

        <form onSubmit={handleSubmit} className="form-content">

          {/* Image Upload */}
          <div className="image-section">
            <div className="image-preview">
              {preview ? (
                <img src={preview} alt="Profile" />
              ) : (
                <span>👤</span>
              )}
            </div>

            <h2>Upload Your Photo</h2>
            <p>JPG, PNG (Max 2MB)</p>

            <label className="upload-btn">
              📷 Choose Image
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
              />
            </label>

            <div className="community">
              Be a Part of Our Student Community
            </div>
          </div>

          {/* Form Fields */}
          <div className="form-fields">

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={data.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={data.email}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              value={data.age}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone"
              value={data.phone}
              onChange={handleChange}
              required
            />

            <div className="gender-section">
              <strong>Gender:</strong>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={data.gender === "male"}
                  onChange={handleChange}
                  required
                />
                Male
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={data.gender === "female"}
                  onChange={handleChange}
                />
                Female
              </label>
            </div>

            <input
              type="text"
              name="father"
              placeholder="Enter your father's name"
              value={data.father}
              onChange={handleChange}
              required
            />

            <button type="submit" className="submit-btn">
              ➤ Submit Registration
            </button>

            <p className="secure-text">
              🔒 Your information is securely submitted.
            </p>

          </div>
        </form>
      </div>
    </div>
  );
};

export default App;
