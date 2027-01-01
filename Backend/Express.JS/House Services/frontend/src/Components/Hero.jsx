import React from 'react';
import { ArrowRight, ShieldCheck, Clock, Headset } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="bg-emerald-800 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <span className="inline-block bg-emerald-700 border border-emerald-500 text-emerald-100 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Trusted Home Services
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Professional Home Services at
              <span className="text-emerald-300"> Your Doorstep.</span>
            </h1>

            <p className="text-emerald-100 text-base md:text-lg mt-6 leading-relaxed max-w-lg">
              From cleaning to repairs, get reliable and affordable
              home services with Kemptora. Your home deserves the best care.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to='/bookservice'
                className="bg-white text-emerald-800 px-7 py-3.5 rounded-full font-bold flex items-center gap-2 hover:bg-emerald-100 transition"
              >
                Book Now <ArrowRight size={19} />
              </Link>

              <a
                href="#categories"
                className="border border-white text-white px-7 py-3.5 rounded-full font-semibold hover:bg-emerald-700 transition"
              >
                Explore Services
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-7 mt-12 pt-7 border-t border-emerald-600">

              <div className="flex items-center gap-3">
                <Clock size={27} className="text-emerald-300" />
                <div>
                  <p className="font-semibold text-sm">Fast Service</p>
                  <p className="text-emerald-200 text-xs">On Time</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={27} className="text-emerald-300" />
                <div>
                  <p className="font-semibold text-sm">Trusted</p>
                  <p className="text-emerald-200 text-xs">Professionals</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Headset size={27} className="text-emerald-300" />
                <div>
                  <p className="font-semibold text-sm">Customer</p>
                  <p className="text-emerald-200 text-xs">Support</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute -top-5 -right-5 w-32 h-32 bg-emerald-500 rounded-full blur-3xl opacity-30" />

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-emerald-700">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1000"
                alt="Professional home service technician"
                className="w-full h-[350px] sm:h-[450px] object-cover"
              />

              <div className="absolute bottom-5 left-5 right-5 bg-white rounded-2xl p-5 text-gray-900 shadow-lg">
                <p className="text-emerald-800 text-sm font-semibold">
                  KEMPTORA HOME CARE
                </p>
                <h3 className="text-xl font-bold mt-1">
                  Your Home, Our Care.
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Making everyday home care easier.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;