import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Analyzer from "./pages/Analyzer";
import BatchAnalyzer from "./pages/BatchAnalyzer";
import AnalysisHistory from "./pages/AnalysisHistory";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard";

const App = () => {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />}/>
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>} />
        <Route path="/analyzer" element={
        <ProtectedRoute>
         <Analyzer />
        </ProtectedRoute> } />
        
        <Route path="/batch-analyzer" element={<BatchAnalyzer />} />
        <Route path="/history" element={<AnalysisHistory />} />
        <Route path="*" element={
            <div className="min-h-screen bg-[#020617] flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-7xl font-bold text-indigo-400">
                  404
                </h1>

                <p className="text-white text-2xl mt-4">
                  Page Not Found
                </p>
              </div>
            </div>
          }
        />
      </Routes>
  </>
  );
};

export default App;