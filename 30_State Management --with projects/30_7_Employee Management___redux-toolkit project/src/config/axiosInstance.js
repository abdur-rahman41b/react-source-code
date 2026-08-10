import axios from "axios";
// https://6950bebe70e1605a108867c9.mockapi.io/api/v1/employee
const api = axios.create({
  baseURL: "https://6950bebe70e1605a108867c9.mockapi.io/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Usage
// api.get("/users").then((response) => console.log(response.data));

export default api;