import React from "react";
import Sidebar from "../components/Sidebar";
import StudentSidebar from "../components/StudentSidebar";
import Topbar from "../components/Topbar";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
    const role = localStorage.getItem("role");

    return (
        <div className="min-h-screen flex bg-gray-50">

            {/* Role-Based Sidebar */}
            {role === "student" ? (
                <StudentSidebar />
            ) : (
                <Sidebar />  // Admin + Teacher (we will add TeacherSidebar later)
            )}

            <div className="flex-1 min-h-screen bg-lightBg">
                <Topbar />
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
