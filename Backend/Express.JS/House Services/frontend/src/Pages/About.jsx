import React from "react";
import {
  ShieldCheck,
  Clock,
  Users,
  Award,
  CheckCircle
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <ShieldCheck size={30} />,
      title: "Trusted Professionals",
      description: "Our service professionals are trained and reliable."
    },
    {
      icon: <Clock size={30} />,
      title: "On-Time Service",
      description: "We respect your time and provide timely services."
    },
    {
      icon: <Users size={30} />,
      title: "Customer First",
      description: "Your satisfaction is our top priority."
    },
    {
      icon: <Award size={30} />,
      title: "Quality Work",
      description: "We focus on quality and dependable service."
    }
  ];

  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-emerald-800 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-emerald-200 font-semibold mb-3">
            ABOUT KEMPTORA
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Making Your Home Care Easier
          </h1>

          <p className="text-emerald-100 max-w-2xl mx-auto text-lg">
            We connect you with trusted professionals for your everyday
            home service needs. Our goal is to make home maintenance
            simple, convenient and reliable.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1000"
            alt="Home service professional"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
        </div>

        <div>
          <p className="text-emerald-800 font-semibold mb-3">
            WHO WE ARE
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mb-5">
            Your Partner for Better Home Services
          </h2>

          <p className="text-gray-600 leading-7 mb-5">
            Kemptora is a home services platform designed to make
            finding professional help easier. Whether you need
            cleaning, plumbing, electrical work or AC repair, we aim
            to bring convenient service options to your doorstep.
          </p>

          <p className="text-gray-600 leading-7 mb-6">
            We believe every home deserves quality care, transparent
            communication and a smooth service experience.
          </p>

          <div className="space-y-3">
            {[
              "Convenient service booking",
              "Focus on customer satisfaction",
              "Multiple home service categories"
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="text-emerald-700" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-emerald-800 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 leading-7">
              To make home services accessible and convenient by
              connecting customers with dependable service
              professionals.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-emerald-800 mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 leading-7">
              To build a trusted platform where customers can
              conveniently find the right help for their home.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <p className="text-emerald-800 font-semibold mb-2">
            WHY CHOOSE US
          </p>

          <h2 className="text-3xl font-bold text-gray-900">
            What Makes Kemptora Different?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-7 rounded-2xl border border-gray-100 hover:shadow-lg transition text-center"
            >
              <div className="text-emerald-800 flex justify-center mb-5">
                {feature.icon}
              </div>

              <h3 className="font-bold text-lg mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-sm leading-6">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;