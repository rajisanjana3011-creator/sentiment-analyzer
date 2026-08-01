import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login", { replace: true });

    window.location.reload();
  };

  const privateLinks = [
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
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-lg border-b border-slate-800">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center">

            <BrainCircuit className="w-6 h-6 text-white" />

          </div>

          <div>

            <h1 className="text-xl font-bold text-white">
              SentimentAI
            </h1>

            <p className="text-xs text-slate-400">
              Gemini Analytics
            </p>

          </div>

        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-3">

          {/* Home */}
          <Link
            to="/"
            className={`flex items-center gap-2 px-5 py-2 rounded-xl transition ${
              location.pathname === "/"
                ? "bg-indigo-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Home className="w-5 h-5" />
            Home
          </Link>

          {/* Private Links */}
          {user &&
            privateLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl transition ${
                  location.pathname === link.path
                    ? "bg-indigo-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}

          {/* Before Login */}
          {!user && (
            <>
              <Link
                to="/login"
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <LogIn className="w-5 h-5" />
                Login
              </Link>

              <Link
                to="/signup"
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-white"
              >
                <UserPlus className="w-5 h-5" />
                Signup
              </Link>
            </>
          )}

          {/* After Login */}
          {user && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white"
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