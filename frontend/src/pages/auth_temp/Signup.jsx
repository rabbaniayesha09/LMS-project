
import React, { useState } from "react";
import api from "../../services/api";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("student");
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/auth/register", { name, email, password, role });
            setSuccess("Account created! You may now login.");
            setTimeout(() => navigate("/"), 1500);
        } catch (err) {
            console.log(err); // this will show the backend error in console
            setError(err?.response?.data?.error || "Signup failed");
        }

    };

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

            {/* LEFT SIDE */}
            <div className="hidden md:flex bg-[#112A46] text-white flex-col justify-center items-center p-10">
                <h1 className="text-4xl font-bold mb-4">Create Account</h1>
                <p className="text-lg opacity-80">
                    Join the Learning Management System
                </p>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center justify-center bg-gray-100 p-8">
                <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8">

                    <h2 className="text-2xl font-bold text-center mb-6 text-[#112A46]">
                        Signup
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg"
                        >
                            <option value="student">Student</option>
                            <option value="teacher">Teacher</option>
                            <option value="admin">Admin</option>
                        </select>

                        <button
                            type="submit"
                            className="w-full bg-[#112A46] text-white py-2 rounded-lg hover:bg-[#0d1f35] transition"
                        >
                            Signup
                        </button>

                        {error && <p className="text-red-600 text-center">{error}</p>}
                        {success && <p className="text-green-600 text-center">{success}</p>}

                        <p className="text-center text-sm mt-4">
                            Already have an account?{" "}
                            <Link className="text-blue-600 hover:underline" to="/">
                                Login
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
