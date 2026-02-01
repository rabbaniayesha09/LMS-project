import React from "react";

/* Simple stat card component (small) */
const StatCard = ({ title, value }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="text-sm text-gray-500">{title}</div>
        <div className="mt-2 text-2xl font-semibold text-gray-900">{value}</div>
    </div>
);

export default function AdminDashboard() {
    // TODO: Replace with real API calls
    const stats = {
        students: 1250,
        teachers: 72,
        feesDue: "₨ 320,000",
        expenses: "₨ 45,000",
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Students" value={stats.students} />
                <StatCard title="Total Teachers" value={stats.teachers} />
                <StatCard title="Fee Due" value={stats.feesDue} />
                <StatCard title="Expenses (Month)" value={stats.expenses} />
            </div>

            {/* Quick actions */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-medium mb-3">Quick Actions</h3>
                <div className="flex flex-wrap gap-3">
                    <button className="btn-primary">Create Fee</button>
                    <button className="px-4 py-2 rounded-md border">Add Student</button>
                    <button className="px-4 py-2 rounded-md border">Import CSV</button>
                </div>
            </div>
        </div>
    );
}
