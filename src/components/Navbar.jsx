import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaBrain,
  FaHome,
  FaChartBar,
  FaHistory,
  FaSignOutAlt,
  FaUserPlus,
  FaSignInAlt,
} from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import toast from "react-hot-toast";

const Navbar = () => {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const loggedUser = JSON.parse(
    localStorage.getItem("loggedUser")
  );

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedUser");

    toast.success("Logged Out Successfully");

    navigate("/login");
  };

  // Active Link Style
  const navStyle = ({ isActive }) =>
    isActive
      ? "text-indigo-400 font-semibold"
      : "text-slate-300 hover:text-indigo-300 transition duration-300";

  return (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-lg">
      
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="bg-indigo-500 p-3 rounded-2xl">
            <FaBrain className="text-white text-2xl" />
          </div>

          <div>
            <h1 className="text-white text-2xl font-bold">
              SentimentAI
            </h1>

            <p className="text-slate-400 text-xs">
              Emotion Analysis Tool
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          
          <NavLink
            to="/"
            className={navStyle}
          >
            <div className="flex items-center gap-2">
              <FaHome />
              Home
            </div>
          </NavLink>

          

          <NavLink
            to="/batch-analyzer"
            className={navStyle}
          >
            <div className="flex items-center gap-2">
              <FaChartBar />
              Batch Analyzer
            </div>
          </NavLink>

          <NavLink
            to="/history"
            className={navStyle}
          >
            <div className="flex items-center gap-2">
              <FaHistory />
              History
            </div>
          </NavLink>

          {!loggedUser ? (
            <>
              <NavLink
                to="/login"
                className={navStyle}
              >
                <div className="flex items-center gap-2">
                  <FaSignInAlt />
                  Login
                </div>
              </NavLink>

              <Link
                to="/signup"
                className="bg-indigo-500 hover:bg-indigo-600 px-5 py-3 rounded-xl text-white font-semibold transition duration-300 flex items-center gap-2"
              >
                <FaUserPlus />
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-xl text-white font-semibold transition duration-300 flex items-center gap-2"
            >
              <FaSignOutAlt />
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-5 py-5 space-y-5">
          
          <NavLink
            to="/"
            className={navStyle}
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex items-center gap-3">
              <FaHome />
              Home
            </div>
          </NavLink>

         
          <NavLink
            to="/batch-analyzer"
            className={navStyle}
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex items-center gap-3">
              <FaChartBar />
              Batch Analyzer
            </div>
          </NavLink>

          <NavLink
            to="/history"
            className={navStyle}
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex items-center gap-3">
              <FaHistory />
              History
            </div>
          </NavLink>

          {!loggedUser ? (
            <>
              <NavLink
                to="/login"
                className={navStyle}
                onClick={() => setMenuOpen(false)}
              >
                <div className="flex items-center gap-3">
                  <FaSignInAlt />
                  Login
                </div>
              </NavLink>

              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="bg-indigo-500 hover:bg-indigo-600 px-5 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition duration-300"
              >
                <FaUserPlus />
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 hover:bg-red-600 px-5 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition duration-300"
            >
              <FaSignOutAlt />
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;