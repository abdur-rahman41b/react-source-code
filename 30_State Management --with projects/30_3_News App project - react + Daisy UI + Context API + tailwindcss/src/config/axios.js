import axios from "axios";

// api instance
const api = axios.create({
  baseURL: "https://newsapi.org/v2",
  timeout: 10000
});

export default api