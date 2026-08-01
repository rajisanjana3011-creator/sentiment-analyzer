import API from "./api";

// Get History
export const getHistory = async () => {
  return await API.get("/history");
};

// Delete One History
export const deleteHistory = async (id) => {
  return await API.delete(`/history/${id}`);
};

// Clear All History
export const clearHistory = async () => {
  return await API.delete("/history");
};