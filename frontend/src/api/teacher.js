import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:4000/api" });

// Teacher Dashboard
export const getTeacherDashboard = (token) =>
    API.get("/dashboard/teacher", {
        headers: { Authorization: `Bearer ${token}` },
    });

// ⭐ FIX: Add this new function
export const getProfile = (token) =>
    API.get("/teacher/profile", {
        headers: { Authorization: `Bearer ${token}` },
    });
