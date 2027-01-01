import React, { useState} from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'



const Category = () => {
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
    <section className="bg-gray-50 py-20 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <span className="text-emerald-800 font-bold uppercase tracking-widest text-sm">
            What We Offer
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Explore Our <span className="text-emerald-800">Services</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            From everyday maintenance to complete home care,
            find trusted professionals for all your needs.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {service.map((item ,i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >

              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-800 transition-colors">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-sm leading-6 mt-3">
                  {item.des}
                </p>

                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 mt-5 text-emerald-800 font-semibold text-sm hover:gap-4 transition-all"
                >
                  Explore Service
                  <ArrowUpRight size={18} />
                </Link>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Category;