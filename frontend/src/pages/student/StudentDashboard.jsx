// src/pages/student/StudentDashboard.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

import Card from "../../components/UI/Card";
import { getStudentDashboard, getStudentCourses, getTimetableForStudent } from "../../services/studentService";
import CoursesList from "../../components/student/CoursesList";
import TimetablePreview from "../../components/student/TimetablePreview";

// Spinner
function Spinner() {
    return (
        <div className="w-full flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-gray-400" />
        </div>
    );
}

export default function StudentDashboard() {

    // ---------------- HOOKS ALWAYS FIRST ----------------
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [courses, setCourses] = useState([]);
    const [timetable, setTimetable] = useState([]);
    const [loadingExtras, setLoadingExtras] = useState(true);

    const localUser = (() => {
        try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; }
    })();

    // ---------------- FETCH DASHBOARD ----------------
    useEffect(() => {
        async function load() {
            setLoading(true);
            setError(null);
            try {
                const res = await getStudentDashboard();
                setData(res?.data ?? res);
            } catch (err) {
                console.error("Dashboard Load Error:", err);
                setError(err);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    // ---------------- FETCH COURSES + TIMETABLE ----------------
    useEffect(() => {
        if (!data) return;

        let mounted = true;

        async function loadExtras() {
            try {
                setLoadingExtras(true);

                // 1) Load courses
                try {
                    const c = await getStudentCourses();
                    if (mounted) setCourses(c || []);
                } catch (e) {
                    if (mounted && data?.student?.courses) {
                        setCourses(data.student.courses.map(x => x.course ?? x));
                    }
                }

                // 2) Load timetable
                try {
                    const studentId = data?.student?.id;
                    if (studentId) {
                        const tt = await getTimetableForStudent(studentId);
                        if (mounted) setTimetable(Array.isArray(tt) ? tt : []);
                    }
                } catch (err) {
                    if (mounted) setTimetable([]);
                }

            } finally {
                if (mounted) setLoadingExtras(false);
            }
        }

        loadExtras();

        return () => { mounted = false };
    }, [data]);

    // ---------------- SAFE VALUES ----------------
    const student = data?.student ?? {};
    const userName = student?.user?.name ?? localUser?.name ?? "Student";

    const attendancePercent = Number(data?.attendancePercent ?? 0);
    const announcements = data?.announcements ?? [];

    const paid = Number(data?.feeSummary?.paid ?? 0);
    const unpaid = Number(data?.feeSummary?.unpaid ?? 0);

    const attendanceData = [
        { name: "Present", value: attendancePercent },
        { name: "Absent", value: Math.max(0, 100 - attendancePercent) },
    ];

    const feeData = [
        { name: "Paid", value: paid },
        { name: "Unpaid", value: unpaid },
    ];

    // ---------------- RENDER UI ----------------

    if (loading) return <Spinner />;

    if (error) {
        return (
            <div className="p-6">
                <Card className="p-6">
                    <h2 className="text-xl font-semibold mb-2">Unable to load dashboard</h2>
                    <p className="text-gray-600 mb-4">{error.message}</p>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => window.location.reload()}>
                        Retry
                    </button>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-10 p-6">

            {/* Heading */}
            <motion.h1
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-gray-900"
            >
                Student Dashboard
            </motion.h1>

            {/* Top 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Welcome */}
                <Card className="shadow-md rounded-2xl p-6 bg-white">
                    <h2 className="text-xl font-semibold">Welcome, {userName}</h2>
                    <p className="text-gray-600 text-sm mt-2">Program: {student?.program ?? "—"}</p>
                    <p className="text-gray-600 text-sm">Semester: {student?.semester ?? "—"}</p>
                    <p className="text-gray-600 text-sm">Enrollment #: {student?.enrollmentNo ?? "—"}</p>
                </Card>

                {/* Attendance */}
                <Card className="shadow-md rounded-2xl p-6">
                    <h3 className="text-lg font-semibold mb-3">Attendance</h3>
                    <div className="w-full h-40">
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={attendanceData}
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={60}
                                    innerRadius={30}
                                    dataKey="value"
                                >
                                    <Cell fill="#4CAF50" />
                                    <Cell fill="#F44336" />
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">Present: {attendancePercent}%</p>
                </Card>

                {/* Fee Summary */}
                <Card className="shadow-md rounded-2xl p-6">
                    <h3 className="text-lg font-semibold mb-3">Fee Summary</h3>
                    <div className="w-full h-48">
                        <ResponsiveContainer>
                            <BarChart data={feeData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="value">
                                    <Cell fill="#2196F3" />
                                    <Cell fill="#FFC107" />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
            {/* 🔥 NEW: Recent Assignments Preview */}
            <Card className="shadow-md rounded-2xl p-6 bg-white">
                <h3 className="text-lg font-semibold mb-4">Recent Assignments</h3>

                <div className="space-y-3">
                    {data?.assignments?.length ? (
                        data.assignments.slice(0, 3).map(a => (
                            <div key={a.id} className="border-b pb-3">
                                <div className="font-semibold">{a.title}</div>
                                <div className="text-sm text-gray-600">{a.description}</div>
                                <div className="text-xs text-gray-500">
                                    Due: {new Date(a.dueDate).toLocaleDateString()}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No assignments uploaded.</p>
                    )}
                </div>
            </Card>
            {/* 🔥 NEW: Latest Results Preview */}
            <Card className="shadow-md rounded-2xl p-6 bg-white">
                <h3 className="text-lg font-semibold mb-4">Latest Grades</h3>

                {data?.results?.length ? (
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b">
                                <th className="py-2 text-left">Course</th>
                                <th className="py-2 text-left">Score</th>
                                <th className="py-2 text-left">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.results.slice(0, 3).map(r => (
                                <tr key={r.id} className="border-b">
                                    <td className="py-2">{r.courseName}</td>
                                    <td>{r.score}</td>
                                    <td className={r.score >= 50 ? "text-green-600" : "text-red-600"}>
                                        {r.score >= 50 ? "Pass" : "Fail"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p className="text-gray-500">No results available.</p>
                )}
            </Card>


            {/* Announcements */}
            <Card className="shadow-md rounded-2xl p-6 bg-white">
                <h3 className="text-lg font-semibold mb-4">Latest Announcements</h3>

                <div className="max-h-60 overflow-y-auto pr-2">
                    {announcements.length ? (
                        announcements.map(a => (
                            <div key={a.id} className="border-b pb-3 mb-3">
                                <div className="font-semibold">{a.title}</div>
                                <div className="text-sm text-gray-600">{a.body}</div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No announcements.</p>
                    )}
                </div>
            </Card>

            {/* Courses & Timetable */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CoursesList courses={courses} />
                <TimetablePreview timetable={timetable} />
            </div>

        </div>
    );
}