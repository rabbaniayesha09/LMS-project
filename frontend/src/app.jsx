import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import TeacherDashboard from "./pages/teacher/TeacherDashboard.jsx";

import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/auth_temp/Login.jsx";
import Signup from "./pages/auth_temp/Signup.jsx";

import MainLayout from "./layouts/MainLayout.jsx";
import StudentLayout from "./layouts/StudentLayout.jsx";
import TeacherLayout from "./layouts/TeacherLayout.jsx";

import AdminDashboard from "./pages/admin/admindashboard.jsx";
import TeacherProfile from "./pages/Profile.jsx";

import StudentDashboard from "./pages/student/StudentDashboard.jsx";
import StudentAssignmentsPage from "./pages/student/StudentAssignmentsPage.jsx";
import AssignmentSubmitPage from "./pages/student/AssignmentSubmitPage.jsx";
import StudentAttendancePage from "./pages/student/StudentAttendancePage.jsx";
import StudentResults from "./pages/student/StudentResults.jsx";
import StudentChallanPage from "./pages/student/StudentChallanPage.jsx";
import StudentAnnouncementsPage from "./pages/student/StudentAnnouncementsPage.jsx";

function App() {
    const { user } = useAuth();

    return (
        <BrowserRouter>
            <Routes>

                {/* AUTH */}
                <Route path="/" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* ADMIN + TEACHER WRAPPER */}
                <Route element={<MainLayout />}>

                    {/* ADMIN */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={["admin"]}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* TEACHER */}
                    <Route
                        path="/teacher"
                        element={
                            <ProtectedRoute allowedRoles={["teacher"]}>
                                <TeacherLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<TeacherDashboard />} />
                        <Route path="profile" element={<TeacherProfile />} />
                    </Route>

                </Route>

                {/* STUDENT — SEPARATE */}
                <Route
                    path="/student"
                    element={
                        <ProtectedRoute allowedRoles={["student"]}>
                            <StudentLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="assignments" element={<StudentAssignmentsPage />} />
                    <Route path="assignments/submit/:id" element={<AssignmentSubmitPage />} />
                    <Route path="attendance" element={<StudentAttendancePage />} />
                    <Route path="results" element={<StudentResults />} />
                    <Route path="fee-challan" element={<StudentChallanPage />} />
                    <Route path="announcements" element={<StudentAnnouncementsPage />} />
                </Route>

                {/* FALLBACK */}
                <Route
                    path="*"
                    element={
                        user?.role === "teacher"
                            ? <Navigate to="/teacher/dashboard" />
                            : user?.role === "student"
                                ? <Navigate to="/student/dashboard" />
                                : <Navigate to="/" />
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
