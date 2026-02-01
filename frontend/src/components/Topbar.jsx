import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Topbar() {
    const { user, logout } = useAuth();

    return (
        <header className="flex items-center justify-end gap-4 p-4 bg-white border-b">
            <div className="hidden md:flex items-center gap-4">
                <span className="text-sm text-gray-600">Signed in as</span>
                <span className="font-medium text-gray-800">{user?.name || "Guest"}</span>
                <button
                    onClick={logout}
                    className="ml-4 px-3 py-1 text-sm rounded bg-red-50 text-red-600 hover:bg-red-100"
                >
                    Logout
                </button>
            </div>
        </header>
    );
}
