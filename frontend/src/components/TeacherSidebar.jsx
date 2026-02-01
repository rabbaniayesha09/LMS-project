// src/components/sidebar/TeacherSidebar.jsx
import { Link } from "react-router-dom";
import React from "react";



export default function TeacherSidebar() {
    return (
        <div className="w-64 h-full bg-gray-800 text-white p-4">
            <h2 className="text-xl font-bold mb-4">Teacher Portal</h2>
            <ul>
                <li className="mb-2">
                    <Link to="/teacher/dashboard" className="hover:text-gray-300">Dashboard</Link>
                </li>
                <li className="mb-2">
                    <Link to="/teacher/profile" className="hover:text-gray-300">Profile</Link>
                </li>
                <li className="mb-2">
                    <Link to="/teacher/students" className="hover:text-gray-300">Students</Link>
                </li>
                <li className="mb-2">
                    <Link to="/teacher/attendance" className="hover:text-gray-300">Attendance</Link>
                </li>
                <li className="mb-2">
                    <Link to="/teacher/attendance-summary" className="hover:text-gray-300">Attendance Summary</Link>
                </li>
                <li className="mb-2">
                    <Link to="/teacher/timetable" className="hover:text-gray-300">Timetable</Link>
                </li>
                <li className="mb-2">
                    <Link to="/teacher/courses" className="hover:text-gray-300">Courses</Link>
                </li>
                <li className="mb-2">
                    <Link to="/teacher/results" className="hover:text-gray-300">Results</Link>
                </li>
                <li className="mb-2">
                    <Link to="/teacher/quiz" className="hover:text-gray-300">Quiz</Link>
                </li>
            </ul>
        </div>
    );
}
