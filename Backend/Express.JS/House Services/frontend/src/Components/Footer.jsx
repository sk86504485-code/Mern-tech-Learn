
import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/logo.webp"
                alt="Kemptora Logo"
                className="w-12 h-12 object-contain bg-white rounded-lg p-1"
              />
              <h2 className="text-2xl font-bold">
                Kemptora
              </h2>
            </div>

            <p className="text-emerald-100 text-sm leading-7">
              Professional and reliable home services at your
              doorstep. Making your everyday life easier with
              trusted professionals.
            </p>

            <div className="flex gap-3 mt-6">
              <SocialIcon icon={<FaFacebookF />} />
              <SocialIcon icon={<FaInstagram />} />
              <SocialIcon icon={<FaTwitter />} />
              <SocialIcon icon={<FaLinkedinIn />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-emerald-100">
              <li><Link className="hover:text-white" to="/">Home</Link></li>
              <li><Link className="hover:text-white" to="/services">Services</Link></li>
              <li><Link className="hover:text-white" to="/about">About Us</Link></li>
              <li><Link className="hover:text-white" to="/reviews">Reviews</Link></li>
              <li><Link className="hover:text-white" to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Our Services
            </h3>

            <ul className="space-y-3 text-sm text-emerald-100">
              <li><Link to="/services/cleaning" className="hover:text-white">Home Cleaning</Link></li>
              <li><Link to="/services/plumbing" className="hover:text-white">Plumbing</Link></li>
              <li><Link to="/services/electrician" className="hover:text-white">Electrician</Link></li>
              <li><Link to="/services/ac-repair" className="hover:text-white">AC Repair</Link></li>
              <li><Link to="/services/painting" className="hover:text-white">Painting</Link></li>
              <li><Link to="/services/pest-control" className="hover:text-white">Pest Control</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm text-emerald-100">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0" />
                <span>Kanpur, Uttar Pradesh, India</span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhoneAlt />
                <span>+91 XXXXX XXXXX</span>
              </li>

              <li className="flex items-center gap-3">
                <FaEnvelope />
                <span>support@kemptora.com</span>
              </li>
            </ul>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-6 bg-white text-emerald-900 px-5 py-3 rounded-lg font-semibold text-sm hover:bg-emerald-100 transition"
            >
              Get in Touch <FaArrowRight />
            </Link>
          </div>

        </div>

        <div className="border-t border-emerald-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-emerald-200">
          <p>© {new Date().getFullYear()} Kemptora. All rights reserved.</p>

          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <button
    type="button"
    className="w-9 h-9 rounded-full bg-emerald-800 flex items-center justify-center hover:bg-white hover:text-emerald-900 transition"
  >
    {icon}
  </button>
);

export default Footer;
