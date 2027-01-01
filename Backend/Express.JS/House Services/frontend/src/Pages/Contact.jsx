import React from "react";
import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import axios  from 'axios'

const Contact = () => {
  const [data ,setData]=useState({
    name:"",
    email:"",
    phone:"",
    subject:"",
    message:"",
    status:"Padding"

  })
   const handleChange=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
   }
   const handleSubmit=async(e)=>{
    e.preventDefault()
   try {
      await axios.post('http://localhost:4000/api/contact/create', data)
     toast.success("Contact detail send succefully")
     setData({
      name:"",
      email:"",
      phone:"",
      subject:"",
      message:""
     })
   } catch (error) {
    console.log(error)
   }
   
   }
  return (
    <div className="min-h-screen bg-gray-50">
       <ToastContainer
       autoClose={3000}
       position="top-right"
       theme="light"
       />
      {/* Hero Section */}
      <section className="bg-emerald-800 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Contact Us
        </h1>

        <p className="text-emerald-100 max-w-2xl mx-auto">
          Have a question or need help? Get in touch with Kemptora.
          We are always ready to assist you.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Get In Touch
            </h2>

            <p className="text-gray-600 mb-8">
              Contact us for home cleaning, plumbing, electrical,
              AC repair and other home services.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 text-emerald-800 p-4 rounded-full">
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Phone</h3>
                  <p className="text-gray-600">+91 8650448526</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 text-emerald-800 p-4 rounded-full">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Email</h3>
                  <p className="text-gray-600">vinayyadav200b@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 text-emerald-800 p-4 rounded-full">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Address</h3>
                  <p className="text-gray-600">Kanpur, Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 text-emerald-800 p-4 rounded-full">
                  <FaClock size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Working Hours</h3>
                  <p className="text-gray-600">Monday - Sunday: 9 AM - 8 PM</p>
                </div>
              </div>

            </div>

            {/* Social Icons */}
            <div className="mt-10">
              <h3 className="font-semibold text-gray-800 mb-4">
                Follow Us
              </h3>

              <div className="flex gap-4">
                {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map(
                  (Icon, index) => (
                    <a
                      key={index}
                      href="#"
                      className="bg-emerald-800 text-white p-3 rounded-full hover:bg-emerald-600 transition"
                    >
                      <Icon size={18} />
                    </a>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-5">

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-700"
                  required
                  value={data.name}
                  name='name'
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-700"
                  required
                  value={data.email}
                  name='email'
                   onChange={handleChange}

                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-700"
                  value={data.phone}
                  name='phone'
                      onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-700"
                  name='subject'
                  value={data.subject}
                      onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-700 resize-none"
                  required
                  value={data.message}
                  name='message'
                      onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-800 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition"
                onClick={handleSubmit}
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;