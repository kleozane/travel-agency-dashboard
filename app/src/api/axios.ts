import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5221/api/test", // .NET backend URL
  headers: {
    "Content-Type": "application/json",
  },
});