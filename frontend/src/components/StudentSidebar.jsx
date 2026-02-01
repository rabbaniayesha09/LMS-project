// src/components/StudentSidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

/**
 * FAST-style student sidebar
 * - tall left column
 * - icons + text
 * - keep links only relevant to students
 */

const links = [
    { to: "/student/dashboard", label: "Dashboard", icon: "🏠" },
    { to: "/student/assignments", label: "Assignments", icon: "📝" },
    { to: "/student/results", label: "Results", icon: "📊" },
    { to: "/student/attendance", label: "Attendance", icon: "✅" },
    { to: "/student/fee-challan", label: "Fee Challan", icon: "💳" },
    { to: "/student/timetable", label: "Timetable", icon: "📅" },
    { to: "/student/announcements", label: "Announcements", icon: "🔔" },
    { to: "/student/profile", label: "Profile", icon: "👤" },
    { to: "/logout", label: "Logout", icon: "⏻" },
];

export default function StudentSidebar() {
    return (
        <aside className="w-64 bg-[#0B4C7A] text-white min-h-screen hidden md:flex flex-col">
            <div className="px-6 py-8 border-b border-blue-800">
                <div className="text-2xl font-bold">LMS</div>
                <div className="text-sm text-blue-100 mt-1">Student Portal</div>
            </div>

            <nav className="flex-1 px-2 py-6">
                {links.map((l) => (
                    <NavLink
                        to={l.to}
                        key={l.to}
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-md mb-1 transition-colors ${isActive
                                ? "bg-white/10 text-white font-semibold shadow-inner"
                                : "text-blue-100 hover:bg-white/5"
                            }`
                        }
                    >
                        <span className="text-lg">{l.icon}</span>
                        <span className="text-sm">{l.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="px-6 py-4 text-xs text-blue-100 border-t border-blue-800">
                <div>Need help? contact support@lms.local</div>
            </div>
        </aside>
    );
}
