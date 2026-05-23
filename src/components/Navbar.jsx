import React from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  BrainCircuit,
  Home,
  LayoutDashboard,
  BarChart3,
  History,
  LogIn,
  UserPlus,
  LogOut,
} from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  // Check Login
  const user = localStorage.getItem("user");

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  const navLinks = [
    {
      name: "Home",
      path: "/",
      icon: <Home className="w-5 h-5" />,
    },
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      name: "Analyzer",
      path: "/analyzer",
      icon: <BarChart3 className="w-5 h-5" />,
    },
    {
      name: "History",
      path: "/history",
      icon: <History className="w-5 h-5" />,
    },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>

          <div>
            <h1 className="text-xl font-black text-white tracking-tight">
              SentimentAI
            </h1>

            <p className="text-xs text-slate-400">
              Gemini Analytics
            </p>
          </div>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-3">

          {navLinks.map((link) => {
            const isActive =
              location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium

                  ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                {link.icon}
                {link.name}
              </Link>
            );
          })}

          {/* Show Login + Signup Before Login */}
          {!user && (
            <>
              <Link
                to="/login"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-all duration-200 text-sm font-medium shadow-lg shadow-emerald-500/20"
              >
                <LogIn className="w-5 h-5" />
                Login
              </Link>

              <Link
                to="/signup"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white transition-all duration-200 text-sm font-medium shadow-lg shadow-pink-500/20"
              >
                <UserPlus className="w-5 h-5" />
                Signup
              </Link>
            </>
          )}

          {/* Show Logout After Login */}
          {user && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition-all duration-200 text-sm font-medium shadow-lg shadow-rose-500/20"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          )}

        </div>

      </div>
    </nav>
  );
}