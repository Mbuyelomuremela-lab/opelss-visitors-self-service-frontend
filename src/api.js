import axios from "axios";

const api = axios.create({
  baseURL: "https://opelss-self-service-backend.vercel.app",
});

export default api;
