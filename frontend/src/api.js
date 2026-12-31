import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://student-management-api-0w61.onrender.com/api"
});
export default api;
