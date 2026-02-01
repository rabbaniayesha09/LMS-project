import React, { useState } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.user, res.data.token);

      if (res.data.user.role === "admin") navigate("/admin/dashboard");
      if (res.data.user.role === "teacher") navigate("/teacher/dashboard");
      if (res.data.user.role === "student") navigate("/student/dashboard");

    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* LEFT SIDE */}
      <div className="hidden md:flex bg-[#112A46] text-white flex-col justify-center items-center p-10">
        <h1 className="text-4xl font-bold mb-4">LMS Portal</h1>
        <p className="text-lg opacity-80">
          Welcome to your Learning Management System
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center bg-gray-100 p-8">
        <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8">

          <h2 className="text-2xl font-bold text-center mb-6 text-[#112A46]">
            Login to Continue
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#112A46] outline-none"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#112A46] outline-none"
            />

            <button
              type="submit"
              className="w-full bg-[#112A46] text-white py-2 rounded-lg hover:bg-[#0d1f35] transition"
            >
              Login
            </button>

            {error && <p className="text-red-600 text-center">{error}</p>}

            <p className="text-center text-sm mt-4">
              Don’t have an account?{" "}
              <Link className="text-blue-600 hover:underline" to="/signup">
                Create account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
