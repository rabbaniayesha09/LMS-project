// src/pages/teacher/Dashboard.jsx
import { useEffect, useState } from "react";
import { getTeacherDashboard } from "../../api/teacher";
import React from "react";

export default function Dashboard() {
    const [data, setData] = useState(null);
    const token = localStorage.getItem("token");

    useEffect(() => {
        getTeacherDashboard(token)
            .then(res => setData(res.data))
            .catch(err => console.error(err));
    }, [token]);

    if (!data) return <p>Loading...</p>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Teacher Dashboard</h1>

            <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-white shadow rounded">
                    <h2 className="font-bold">Courses</h2>
                    <p>{data.coursesCount}</p>
                </div>
                <div className="p-4 bg-white shadow rounded">
                    <h2 className="font-bold">Students</h2>
                    <p>{data.studentsCount}</p>
                </div>
                <div className="p-4 bg-white shadow rounded">
                    <h2 className="font-bold">Attendance %</h2>
                    <p>{data.attendancePercentage}</p>
                </div>
            </div>
        </div>
    );
}
