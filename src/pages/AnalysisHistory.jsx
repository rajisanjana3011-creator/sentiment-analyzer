import { useEffect, useState } from "react";
import HistoryCard from "../components/HistoryCard";
import { FaHistory, FaSearch } from "react-icons/fa";
import toast from "react-hot-toast";

const AnalysisHistory = () => {
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  // Load History
  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("history")) || [];

    setHistory(savedHistory.reverse());
  }, []);

  // Delete History Item
  const handleDelete = (id) => {
    const updatedHistory = history.filter(
      (item) => item.id !== id
    );

    setHistory(updatedHistory);

    localStorage.setItem(
      "history",
      JSON.stringify(updatedHistory.reverse())
    );

    toast.success("Analysis Deleted");
  };

  // Filter Logic
  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.text
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesFilter =
      filter === "All"
        ? true
        : item.sentiment === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-slate-950 px-5 py-10">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex items-center gap-4">
          <FaHistory className="text-indigo-400 text-4xl" />

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Analysis History
            </h1>

            <p className="text-slate-400 mt-2 text-lg">
              View and manage your previous sentiment analyses
            </p>
          </div>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-5 mb-10">
        
        {/* Search */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-2xl px-4">
          <FaSearch className="text-slate-400" />

          <input
            type="text"
            placeholder="Search analysis..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-white outline-none px-3 py-4"
          />
        </div>

        {/* Filter */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-2xl px-4 py-4 text-white outline-none"
        >
          <option value="All">All Sentiments</option>
          <option value="Positive">Positive</option>
          <option value="Negative">Negative</option>
          <option value="Neutral">Neutral</option>
        </select>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto">
        {filteredHistory.length > 0 ? (
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredHistory.map((item) => (
              <HistoryCard
                key={item.id}
                item={item}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white">
              No Analysis Found
            </h2>

            <p className="text-slate-400 mt-4 text-lg">
              Your saved sentiment analyses will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisHistory;