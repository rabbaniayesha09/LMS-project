import React from "react";
import { NavLink } from "react-router-dom";

const links = [

    { to: "/admin/dashboard", label: "Admin Dashboard" },
    { to: "/student/dashboard", label: "Student Dashboard" },
    { to: "/teacher/dashboard", label: "Teacher Dashboard" },
    { to: "/admin/fees", label: "Fees" },
    { to: "/admin/expenses", label: "Expenses" },
    { to: "/admin/payroll", label: "Payroll" },
    { to: "/admin/reports", label: "Reports" },


];

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white border-r hidden md:block">
            <div className="p-6">
                <h1 className="text-2xl font-bold text-primary">LMS</h1>
            </div>

            <nav className="px-3 py-4">
                {links.map((l) => (
                    <NavLink
                        key={l.to}
                        to={l.to}
                        className={({ isActive }) =>
                            `block px-4 py-2 rounded-md mb-1 ${isActive ? "bg-primary text-white" : "text-gray-700 hover:bg-gray-100"
                            }`
                        }
                    >
                        {l.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
