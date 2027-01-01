
import React, { useState } from "react";
import "../CSS/BookService.css";
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';

const BookService = () => {
  const services = [
    { name: "Electrician"},
    { name: "Plumber" },
    { name: "AC Repair" },
    { name: "Home Cleaning" },
    { name: "Carpenter" },
    { name: "Painting" },
    { name: "Appliance Repair" },
    { name: "Other Service" },
  ];

  const [form, setForm] = useState({
    service: "",
    date: "",
    time: "",
    duration: "2",
    pricingType: "hourly",
    budget: "",
    name: "",
    phone: "",
    email: "",
    city: "Kanpur",
    state: "Uttar Pradesh",
    pincode: "",
    landmark: "",
    address: "",
  });
  const [time ,setTime]=useState('')

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  



  const handleSubmit = async(e) => {
    e.preventDefault();

    if (!form.service) {
      alert("Please select a service");
      return;
    }

    if (!form.date || !form.time) {
      alert("Please select booking date and time");
      return;
    }

    const bookingData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      bookingData.append(key, value);
    });
      
        try {
          
          const res =await axios.post('http://localhost:4000/api/book/create',form)
          console.log(res)
          setForm({
            service: "",
              date: "",
              time: "",
              duration: "2",
              pricingType: "hourly",
              budget: "",
              name: "",
              phone: "",
              email: "",
              city: "Kanpur",
              state: "Uttar Pradesh",
              pincode: "",
              landmark: "",
              address: "",

          })
          setTime(6000)
          toast.success(`Opder place service problem conformation on your whatsApp ${form.phone}  thank you`)
          
        } catch (error) {
          console.log(error)
        }

   
  };

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <section className="book-service-section">
      <div className="book-service-container">
        <ToastContainer
        position="top-right"
        autoClose={time}
        />

        <div className="book-service-heading">
          <span className="book-service-tag">BOOK A SERVICE</span>
          <h2>Book Your Home Service</h2>
          <p>
            Tell us what you need. Our professionals will help
            you get the job done.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="book-service-form">

          {/* SERVICE DETAILS */}
          <div className="booking-card">
            <h3>01. Select Your Service</h3>
            <p>Choose the service you need at your home.</p>

            <div className="form-group">
              <label htmlFor="service">Select Service *</label>

              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">Choose your service</option>
                {services.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

          
          </div>

          {/* DATE AND TIME */}
          <div className="booking-card">
            <h3>02. Schedule Your Service</h3>
            <p>Select your preferred date and time.</p>

            <div className="form-grid">
              <div className="form-group">
                <label>Booking Date *</label>
                <input
                  type="date"
                  name="date"
                  min={minDate}
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Preferred Time *</label>
                <select
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  <option value="09:00 AM - 11:00 AM">09 AM - 11 AM</option>
                  <option value="11:00 AM - 01:00 PM">11 AM - 01 PM</option>
                  <option value="01:00 PM - 03:00 PM">01 PM - 03 PM</option>
                  <option value="03:00 PM - 05:00 PM">03 PM - 05 PM</option>
                  <option value="05:00 PM - 07:00 PM">05 PM - 07 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Expected Work Duration *</label>
              <select
                name="duration"
                value={form.duration}
                onChange={handleChange}
                required
              >
                <option value="1">1 Hour</option>
                <option value="2">2 Hours</option>
                <option value="3">3 Hours</option>
                <option value="4">4 Hours</option>
                <option value="5">5 Hours</option>
                <option value="6">6 Hours</option>
                <option value="8">8 Hours</option>
                <option value="12">Full Day (12 Hours)</option>
              </select>
            </div>

            {/* PRICING TYPE */}
            <div className="form-group">
              <label>How Would You Like to Pay? *</label>

              <div className="pricing-options">
                <label className={`pricing-option ${form.pricingType === "hourly" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="pricingType"
                    value="hourly"
                    checked={form.pricingType === "hourly"}
                    onChange={handleChange}
                  />
                  <span>
                    <strong>Hourly Basis</strong>
                    <small>Pay according to working hours.</small>
                  </span>
                </label>

                <label className={`pricing-option ${form.pricingType === "fixed" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="pricingType"
                    value="fixed"
                    checked={form.pricingType === "fixed"}
                    onChange={handleChange}
                  />
                  <span>
                    <strong>Fixed / Theka Basis</strong>
                    <small>One fixed price for the complete work.</small>
                  </span>
                </label>
              </div>
            </div>

            
              <div className="form-group">
                <label>Expected Budget (Optional)</label>
                <input
                  type="number"
                  name="budget"
                  min="0"
                  placeholder="Enter your expected budget"
                  value={form.budget}
                  onChange={handleChange}
                />
                <small className="field-note">
                  Final fixed quotation will be shared after inspecting
                  the work.
                </small>
              </div>
          
          </div>

         
         

          {/* CUSTOMER DETAILS */}
          <div className="booking-card">
            <h3>04. Your Information</h3>
            <p>Enter your contact details.</p>

            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              

              <div className="form-group">
                <label>Email Address*</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* ADDRESS */}
          <div className="booking-card">
            <h3>05. Service Address</h3>
            <p>Where do you want our professional to visit?</p>

            <div className="form-grid">
              <div className="form-group">
                <label>City *</label>
                <select
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                >
                  <option value="Kanpur">Kanpur</option>
                </select>
              </div>

              <div className="form-group">
                <label>State *</label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label>PIN Code *</label>
                <input
                  type="text"
                  name="pincode"
                  placeholder="6-digit PIN code"
                  pattern="[0-9]{6}"
                  maxLength="6"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Landmark</label>
                <input
                  type="text"
                  name="landmark"
                  placeholder="Near school, hospital etc."
                  value={form.landmark}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Full Address *</label>
              <textarea
                name="address"
                rows="4"
                placeholder="House number, street, area and complete address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* BOOKING SUMMARY */}
          <div className="booking-card booking-summary">
            <h3>06. Booking Summary</h3>

            <div className="summary-row">
              <span>Service</span>
              <strong>{form.service || "Not selected"}</strong>
            </div>

            <div className="summary-row">
              <span>Date</span>
              <strong>{form.date || "Not selected"}</strong>
            </div>

            <div className="summary-row">
              <span>Time</span>
              <strong>{form.time || "Not selected"}</strong>
            </div>

            <div className="summary-row">
              <span>Pricing</span>
              <strong>
                {form.pricingType === "hourly" ? "Hourly" : "Fixed / Theka"}
              </strong>
            </div>

           

            <p className="field-note">
              Final charges may change after inspection and customer approval.
            </p>

            <button type="submit" className="book-service-btn">
              Confirm Booking
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default BookService;
