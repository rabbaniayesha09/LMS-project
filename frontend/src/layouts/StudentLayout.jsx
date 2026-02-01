// src/layouts/StudentLayout.jsx
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import StudentSidebar from "../components/StudentSidebar";
import Topbar from "../components/Topbar";
import { HiMenu } from "react-icons/hi";

export default function StudentLayout() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* --------- MOBILE SIDEBAR (Slide-in) --------- */}
            <div
                className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 
                    ${mobileOpen ? "bg-black/40 visible" : "invisible"}`}
                onClick={() => setMobileOpen(false)}
            />

            <div
                className={`fixed z-50 top-0 left-0 h-full w-64 bg-white shadow-lg 
                    transform transition-transform duration-300 lg:hidden
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <StudentSidebar onClose={() => setMobileOpen(false)} />
            </div>

            {/* --------- DESKTOP SIDEBAR --------- */}
            <div className="hidden lg:block">
                <StudentSidebar />
            </div>

            {/* --------- MAIN CONTENT AREA --------- */}
            <div className="flex-1 flex flex-col min-h-screen">

                {/* TOP BAR */}
                <div className="shadow-sm bg-white sticky top-0 z-30 flex items-center p-4">
                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden mr-3"
                        onClick={() => setMobileOpen(true)}
                    >
                        <HiMenu size={28} />
                    </button>

                    <Topbar />
                </div>

                {/* PAGE CONTENT */}
                <main className="p-4 md:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
