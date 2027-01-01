import React, { useEffect, useState } from "react";
import { Star, UserRound, MessageSquare } from "lucide-react";
import axios from "axios";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
 /* {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    comment: "Excellent cleaning service. The team was professional and punctual.",
  },
  {
    id: 2,
    name: "Priya Verma",
    rating: 4,
    comment: "Very good service and friendly staff. Highly recommended!",
  },
  {
    id: 3,
    name: "Amit Kumar",
    rating: 5,
    comment: "Quick response and excellent work. I am very satisfied.",
  },*/

 const [formData, setFormData] = useState({
    name: "",
    rating: 5,
    review: "",
  });
  const fetchdata=async()=>{
    try {
      const res= await axios.get('http://localhost:4000/api/review/getall')
      console.log(res)
      setReviews(res.data.reviews)
      
    } catch (error) {
      console.log(error)
    }
  }

  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
 console.log(formData.rating);
 
    if (!formData.name.trim() || !formData.review.trim()) {
      alert("Please fill all fields");
      return;
    }

   try {
    const create= await axios.post('http://localhost:4000/api/review/create',formData)
console.log(create)
fetchdata()
    setFormData({
      name: "",
      rating: 5,
      review: "",
    });
  
   } catch (error) {
    console.log(error)
    
   }

  }
  useEffect(()=>{
    fetchdata()
  },[])

  return (
    <section id="reviews" className="py-20 px-5 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-emerald-800 font-semibold uppercase tracking-wider">
            Customer Reviews
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            What Our Customers Say
          </h2>

          <p className="text-gray-500 mt-3">
            Your satisfaction is our biggest achievement.
          </p>
        </div>

        {/* Review Cards */}
        <div  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
           
              key={review.id}
              className="bg-white  p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition"
            >
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className={
                      star <= review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed">
                "{review.review}"
              </p>

              <div className="flex items-center gap-3 mt-6">
                <div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">
                  <UserRound size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {review.name}
                  </h3>
                  <p className="text-sm text-gray-400">Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Review Form */}
        <div className="max-w-2xl mx-auto mt-16 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare className="text-emerald-800" size={26} />

            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                Write a Review
              </h3>
              <p className="text-gray-500 text-sm">
                Share your experience with Kemptora.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block font-medium mb-2">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-700"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Your Rating
              </label>

              <select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-700"
              >
                <option value="5">★★★★★ - Excellent</option>
                <option value="4">★★★★ - Very Good</option>
                <option value="3">★★★ - Good</option>
                <option value="2">★★ - Average</option>
                <option value="1">★ - Poor</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">
                Your Review
              </label>

              <textarea
                name="review"
                value={formData.review}
                onChange={handleChange}
                placeholder="Write your experience..."
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-700 resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-semibold py-3 rounded-lg transition"
            >
              Submit Review
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Reviews;