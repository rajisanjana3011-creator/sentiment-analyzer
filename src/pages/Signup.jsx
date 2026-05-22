import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaBrain,
} from "react-icons/fa";
import toast from "react-hot-toast";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try{
      const userData = {
      email:formData.email,
      password:formData.password,
     };
     const { username, email, password } = formData;
    

     const response = await fetch("http://localhost:5000/users",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body: JSON.Stringify(userData),
    });
    if (response.ok){
      toast.success("Account Created Successfully");
      
      navigate("/login");
    }else{
      alert("Signup Failed")
    }
  }catch(error){
    console.log(error);

    alert("Server Error");
  }
};

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-8">
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-500 p-4 rounded-2xl">
            <FaBrain className="text-white text-3xl" />
          </div>

          <h1 className="text-3xl font-bold text-white mt-4">
            Create Account
          </h1>

          <p className="text-slate-400 mt-2 text-center">
            Join the AI Sentiment Analyzer platform
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name */}
          <div>
            <label className="text-slate-300 block mb-2">
              Full Name
            </label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl px-4">
              <FaUser className="text-slate-400" />

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-transparent outline-none text-white px-3 py-4"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-slate-300 block mb-2">
              Email Address
            </label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl px-4">
              <FaEnvelope className="text-slate-400" />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-transparent outline-none text-white px-3 py-4"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-slate-300 block mb-2">
              Password
            </label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl px-4">
              <FaLock className="text-slate-400" />

              <input
                type="password"
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-transparent outline-none text-white px-3 py-4"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-slate-300 block mb-2">
              Confirm Password
            </label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl px-4">
              <FaLock className="text-slate-400" />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full bg-transparent outline-none text-white px-3 py-4"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-xl font-semibold transition duration-300"
          >
            Create Account
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-slate-400 mt-8">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;