import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaBrain } from "react-icons/fa";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const response = await fetch(`http://localhost:5000/users?email=${email}&password=${password}`);
      const data = await response.json();

      if (data.length>0){
        logalStorage.setItem("user",JSON.stringify(data[0]));

        alert("Login Successfully");
        navigate("/analyzer");
      }else{
        alert("Invalid Email or Password");
      }
      
    }catch (error){
      console.log(error);
    }
 };

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) =>{
    setFormData({
      ...formData,[e.target.name]: e.target.value,
    });
  };
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-8">
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-500 p-4 rounded-2xl">
            <FaBrain className="text-white text-3xl" />
          </div>

          <h1 className="text-3xl font-bold text-white mt-4">
            Welcome Back
          </h1>

          <p className="text-slate-400 mt-2 text-center">
            Login to continue your AI sentiment analysis
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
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
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-transparent outline-none text-white px-3 py-4"
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-xl font-semibold transition duration-300"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-slate-400 mt-8">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  );

}
export default Login;