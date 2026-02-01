import api from "./api";

export async function getStudentDashboard() {
    const res = await api.get("/studentDashboard");
    return res.data;
}




// ----------------------------------
// ANNOUNCEMENTS
// ----------------------------------
export async function getAnnouncements() {
    const res = await api.get("/announcements");
    return res.data;
}

// ----------------------------------
// ATTENDANCE
// ----------------------------------
export async function getAttendance() {
    const res = await api.get("/student-attendance");
    return res.data;
}

// ----------------------------------
// FEE CHALLANS
// ----------------------------------
export async function getFeeChallans() {
    const res = await api.get("/feeChallan");
    return res.data;
}

export async function downloadChallan(id) {
    const res = await api.get(`/feeChallan/download/${id}`, {
        responseType: "blob",
    });
    return res;
}

// ----------------------------------
// ASSIGNMENTS
// ----------------------------------
export async function listAssignments() {
    const res = await api.get("/student/assignments");
    return res.data;
}

export async function uploadAssignmentFile(id, formData) {
    const res = await api.post(`/student/assignments/${id}/submit`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
}

// ----------------------------------
// GRADES / RESULTS
// ----------------------------------
export async function getGrades() {
    const res = await api.get("/student/results");
    return res.data;
}

export async function getStudentCourses() {
    // ideally backend has an endpoint, but we can reuse dashboard payload or call /student/profile
    // Try /student/profile first (you have it in backend)
    const res = await api.get("/student/profile");
    // backend returns { student: { courses: [...] } } in many implementations; handle both shapes
    const student = res.data?.student ?? res.data;
    const courses = student?.courses ?? (student?.courses?.map?.((c) => c.course) ?? []);
    // If the profile includes StudentProfile.courses relation with course, prefer that
    return courses;
}

// Get timetable for student (uses timetable route /api/timetable/student/:id if available)
// If your backend uses another path, change accordingly.
export async function getTimetableForStudent(studentId) {
    // If you have a route like /api/timetable/student/:id use it:
    const res = await api.get(`/timetable/student/${studentId}`);
    return res.data; // expect array of timetable entries
}
