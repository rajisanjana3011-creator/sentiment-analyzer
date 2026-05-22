import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div>
  

      <div style={{ padding: "40px" }}>
        <h1>Dashboard</h1>

        <button onClick={() => navigate("/analyzer")}>
          Go To Analyzer
        </button>
      </div>
    </div>
  );
};

export default Dashboard;