
import { useState,useEffect } from "react";
import axios from 'axios'
import React from "react";


const Services = () => {
  const [service,setService]=useState([])
  const fetchServices=async()=>{
   try {
     const res= await axios.get('http://localhost:4000/api/category/getall')
    const data= res.data.category
    setService(data)
    
   } catch (error) {
     console.log(error)
   }
    
  }
  useEffect(()=>{
   fetchServices()
  },[])
  return (
    <section id="services" className="py-20 px-5 md:px-10 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-emerald-800 font-semibold uppercase tracking-wider text-sm">
            What We Offer
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Our Professional Services
          </h2>

          <p className="text-gray-600 mt-4 leading-7">
            From everyday home maintenance to expert repairs,
            Kemptora makes your home care simple and hassle-free.
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {service.map((service,i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl  transition-all duration-300 group card"
            >
              <div className="w-full h-40 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center text-3xl group-hover:bg-emerald-800 group-hover:text-white transition-all duration-300">
                <img src={service.image} alt={service.name} className="w-full h-40 rounded-xl"/>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mt-6">
                {service.name}
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                {service.des}
              </p>

              <a
                href="/services"
                className="inline-block mt-6 text-emerald-800 font-semibold hover:text-emerald-600"
              >
                Explore Service →
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
