
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, ArrowRight } from 'lucide-react';


const Header = ({isLoggedIn=false}) => {
  const [isOpen, setIsOpen] = useState(false);
  const token=localStorage.getItem("token")
  if(token){
     isLoggedIn=true
  }

  const navLinks = [
    { name: 'Home', link: '/' },
    { name: 'Services', link: '/services' },
    { name: 'About Us', link: '/about' },
    { name: 'Why Choose Us', link: '/why-us' },
    { name: 'Reviews', link: '/reviews' },
    { name: 'Contact', link: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.webp"
            alt="Kemptora Logo"
            className="w-12 h-12 object-contain"
          />
          <span className="text-2xl font-extrabold text-gray-900">
            Kemp<span className="text-emerald-700">tora.</span>
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              className="text-sm font-semibold text-gray-600 hover:text-emerald-800 transition"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <button aria-label="Search" className="text-gray-700 hover:text-emerald-800">
            <Search size={21} />
          </button>

          {isLoggedIn ? (
            <Link
              to="/bookservice"
              className="flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-3 rounded-full font-semibold text-sm"
            >
              Book a Service <ArrowRight size={18} />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-emerald-800 font-semibold hover:text-emerald-600"
              >
                Login
              </Link>

              <Link
                to="/login"
                className="bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-3 rounded-full font-semibold text-sm transition"
              >
                Order Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-emerald-900"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t px-6 py-5 shadow-lg">
          <div className="flex flex-col gap-5">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setIsOpen(false)}
                className="font-semibold text-gray-700 hover:text-emerald-800"
              >
                {item.name}
              </a>
            ))}

            {isLoggedIn ? (
              <Link
                to="/bookservice"
                onClick={() => setIsOpen(false)}
                className="bg-emerald-800 text-white text-center py-3 rounded-xl font-semibold"
              >
                Book a Service
              </Link>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 text-center border border-emerald-800 text-emerald-800 py-3 rounded-xl font-semibold"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 text-center bg-emerald-800 text-white py-3 rounded-xl font-semibold"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;