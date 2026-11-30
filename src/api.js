import axios from "axios";

const api = axios.create({
  // Override with VITE_API_URL for local development; defaults to production.
  baseURL:
    import.meta.env.VITE_API_URL || "https://opelss-self-service-backend.vercel.app",
});

export default api;
