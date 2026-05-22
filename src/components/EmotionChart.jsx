import React from "react";
import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid } from "recharts";

const EmotionChart = ({ emotions }) => {
  if (!emotions || emotions.length === 0) return null;

  return (
    <div className="mt-6 bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6">
        Emotion Analysis
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={emotions}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="value" fill="#3B82F6" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmotionChart;