import React from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Lock, Phone, ArrowRight } from 'lucide-react';

const Signup = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-gray-100">

        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="/logo.webp"
            alt="Kemptora"
            className="w-16 h-16 object-contain mx-auto"
          />

          <h1 className="text-3xl font-bold text-gray-900 mt-3">
            Create Your <span className="text-emerald-800">Account</span>
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Join Kemptora and make home care easier.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Full Name
            </label>

            <div className="relative mt-2">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <div className="relative mt-2">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Phone Number
            </label>

            <div className="relative mt-2">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="tel"
                placeholder="Enter your phone number"
                required
                className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Password
            </label>

            <div className="relative mt-2">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="password"
                placeholder="Create a password"
                required
                className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-800 hover:bg-emerald-900 text-white py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 transition mt-3"
          >
            Create Account <ArrowRight size={19} />
          </button>

        </form>

        <p className="text-center text-gray-500 text-sm mt-7">
          Already have an account?
          <Link to="/login" className="text-emerald-800 font-bold ml-1">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;