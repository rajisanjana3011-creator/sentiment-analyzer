import API from "./api";

// Register User
export const registerUser = async (userData) => {
  return await API.post("/auth/register", userData);
};

// Login User
export const loginUser = async (userData) => {
  return await API.post("/auth/login", userData);
};

// Get Logged-in User Profile
export const getProfile = async () => {
  return await API.get("/auth/profile");
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};