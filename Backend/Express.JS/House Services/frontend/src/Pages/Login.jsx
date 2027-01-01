
import React, { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";
import { Mail, User, ShieldCheck, ArrowRight } from "lucide-react";
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
const Login = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [ loading,setLoading]=useState(false)
  const navigate= useNavigate()

  const handleSendOtp = async(e) => {
    e.preventDefault();
    
      if(loading) return;
    if (!name.trim() || !email.trim()) {
      toast.warning("Enter Email and Name");
      return;
    }  
    try {
      setLoading(true)
       const res=await axios.post('http://localhost:4000/api/user/login/send-otp',{email})
    
      toast.success(`${res.data} on ${email}`)
      setLoading(false)
      
      setStep(2);
    } catch (error) {
      toast.error("Server Error")
    }
   

   
  };

  const handleVerifyOtp = async(e) => {
    e.preventDefault();
    if(loading) return;

   {/*  if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP.");
      return;
    }*/}

    try {
         setLoading(true)
               
        const res= await axios.post('http://localhost:4000/api/user/login/verified-otp',{email , otp})

          navigate('/')
          toast.success(`${res.data.message}`)
          setLoading(false)
           const token= res.data.token
           console.log(token);
          localStorage.setItem("token",token)
        
      
    } catch (error) {
       console.log(error);
       toast.error("Server Error")
       setLoading(false)
       
    }
     
    // Frontend demo only: real OTP verification needs backend.
    
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
            <ToastContainer 
            position="top-right"
            autoClose={2000}
            theme="light"
            />
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <img
            src="/logo.webp"
            alt="Kemptora Logo"
            className="w-11 h-11 object-contain"
          />
          <span className="text-2xl font-bold text-emerald-800">
            Kemptora
          </span>
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            {step === 1 ? "Welcome to Kemptora" : "Verify Your Email"}
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            {step === 1
              ? "Login or create an account using your email."
              : `We've sent a 6-digit OTP to ${email}`}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Name
              </label>

              <div className="relative">
                <User className="absolute left-3 top-3.5 text-gray-400" size={19} />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-emerald-800"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-gray-400" size={19} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-emerald-800"
                  required
                />
              </div>
            </div>

            <button
              type="submit"    disabled={loading}
              className="w-full bg-emerald-800 text-white py-3 rounded-lg font-semibold hover:bg-emerald-900 transition flex items-center justify-center gap-2"
            >
              {loading ? "please wait ...":" Send OTP"} <ArrowRight size={18} />
            </button>
             
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-5">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter 6-Digit OTP
              </label>

              <div className="relative">
                <ShieldCheck className="absolute left-3 top-3.5 text-gray-400" size={19} />

                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 text-center tracking-[0.5em] text-xl font-semibold outline-none focus:ring-2 focus:ring-emerald-800"
                  required
                />
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full bg-emerald-800 text-white py-3 rounded-lg font-semibold hover:bg-emerald-900 transition"
            >
              {loading ? "Wait to verifying..":"Verify & Continue"}
            </button>

            <button
              type="button"
              onClick={() => {
                setStep(1);
                setOtp("");
              }}
              className="w-full text-emerald-800 font-medium text-sm hover:underline"
            >
              Change Email
            </button>

          </form>
        )}

        <p className="text-center text-xs text-gray-400 mt-7">
          By continuing, you agree to Kemptora's Terms & Privacy Policy.
        </p>

      </div>
    </div>
  );
};

export default Login;
