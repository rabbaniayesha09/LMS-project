const path = require('path');
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const activityRoutes = require('./routes/activityRoutes');
app.use('/api/activity', activityRoutes);
const cron = require('node-cron');
const { runOverdueCheck } = require('./controllers/feeChallanController'); // re-use controller function we added


// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const studentRoutes = require('./routes/student');
const teacherRoutes = require('./routes/teacher');
const adminRoutes = require('./routes/admin');
const courseRoutes = require('./routes/course');
const enrollmentRoutes = require('./routes/enrollment');
const attendanceRoutes = require('./routes/attendance');
const teacherAttendanceRoutes = require("./routes/teacherAttendance");
const adminAttendanceSummaryRoutes = require('./routes/adminAttendanceSummary');
const studentAttendanceSummaryRoutes = require('./routes/studentAttendanceSummary');
const announcementRoutes = require('./routes/announcement');
const resultRoutes = require('./routes/resultRoutes');
const quizRoutes = require("./routes/quizRoutes");
const feeChallanRoutes = require('./routes/feeChallanRoutes');
const feeStructureRoutes = require('./routes/feeStructureRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const payrollRoutes = require('./routes/payrollroutes');



app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/assets', express.static(path.join(__dirname, '../assets')));

// Base route
app.get('/', (req, res) => res.send('LMS backend running'));

// Register routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/course', courseRoutes);
app.use('/api/enrollment', enrollmentRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use("/api/teacher-attendance", teacherAttendanceRoutes);
app.use('/api/admin/attendance', adminAttendanceSummaryRoutes);
app.use('/api/student-attendance', studentAttendanceSummaryRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/feeChallan', feeChallanRoutes);
app.use('/api', expenseRoutes);
app.use('/api/payroll', payrollRoutes);





// Schedule overdue checker
// Cron expression from env (optional) or default daily at 02:00 server time.
const OVERDUE_CRON = process.env.OVERDUE_CRON || '0 2 * * *'; // every day at 02:00
cron.schedule(OVERDUE_CRON, async () => {
    try {
        console.log(`[Cron] Running overdue check (${new Date().toISOString()})`);
        const res = await runOverdueCheck();
        console.log(`[Cron] Overdue check result:`, res);
    } catch (err) {
        console.error('[Cron] Error running overdue check:', err);
    }
});



// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
