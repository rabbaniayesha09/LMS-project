// src/controllers/resultController.js
const prisma = require('../prismaclient');
const { createActivity } = require('./activityController');




// Create Result (teacher or admin)
exports.createResult = async (req, res) => {
    try {
        const { role, id: userId } = req.user;
        const { studentId, courseId, marks, grade, remarks } = req.body;

        if (!studentId || !courseId || marks == null || !grade) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        if (role !== 'teacher' && role !== 'admin') {
            return res.status(403).json({ error: 'Only teachers or admin can post results' });
        }

        // If teacher, verify teacher profile + that teacher teaches the course
        if (role === 'teacher') {
            const teacherProfile = await prisma.teacherProfile.findUnique({ where: { userId } });
            if (!teacherProfile) return res.status(404).json({ error: 'Teacher profile not found' });

            const teachesCourse = await prisma.course.findFirst({
                where: { id: courseId, teacherId: teacherProfile.id }
            });
            if (!teachesCourse) return res.status(403).json({ error: 'You are not assigned to this course' });
        }

        // Optional: check student exists (StudentProfile must exist)
        const stu = await prisma.studentProfile.findUnique({ where: { id: studentId } });
        if (!stu) return res.status(404).json({ error: 'Student profile not found' });

        // Optional: prevent duplicate result for same student+course
        const existing = await prisma.result.findFirst({
            where: { studentId, courseId }
        });
        if (existing) return res.status(400).json({ error: 'Result already exists for this student and course' });

        const result = await prisma.result.create({
            data: { studentId, courseId, marks, grade, remarks }
        });
        await createActivity({
            userId,
            action: 'create_result',
            entity: 'Result',
            entityId: result.id,
            details: `Result created for studentId=${studentId}, courseId=${courseId}, marks=${marks}, grade=${grade}`,
            ip: req.ip
        });


        return res.status(201).json({ message: '✅ Result created successfully', result });
    } catch (err) {
        console.error('Error creating result:', err);
        return res.status(500).json({ error: 'Server error while creating result' });
    }
};

// Get all results (admin/teacher/student permissioned inside)
exports.getAllResults = async (req, res) => {
    try {
        const { role, id: userId } = req.user;
        let results;

        if (role === 'admin') {
            results = await prisma.result.findMany({
                include: {
                    // result.student is a User in your schema, so select fields directly
                    student: { select: { id: true, name: true, email: true } },
                    course: { select: { id: true, title: true, code: true } }
                },
                orderBy: { id: 'desc' }
            });
        } else if (role === 'teacher') {
            const teacherProfile = await prisma.teacherProfile.findUnique({ where: { userId } });
            if (!teacherProfile) return res.status(404).json({ error: 'Teacher profile not found' });

            results = await prisma.result.findMany({
                where: { course: { teacherId: teacherProfile.id } },
                include: {
                    student: { select: { id: true, name: true, email: true } },
                    course: { select: { id: true, title: true, code: true } }
                },
                orderBy: { id: 'desc' }
            });
        } else if (role === 'student') {
            // student user id maps to Result.studentId (your Result.student is User)
            results = await prisma.result.findMany({
                where: { studentId: userId },
                include: {
                    course: { select: { id: true, title: true, code: true } }
                },
                orderBy: { id: 'desc' }
            });
        } else {
            return res.status(403).json({ error: 'Unauthorized role' });
        }

        return res.json({ results });
    } catch (err) {
        console.error('Error fetching results:', err);
        return res.status(500).json({ error: 'Server error while fetching results' });
    }
};

// Get single result by id (with authorization)
exports.getResultById = async (req, res) => {
    try {
        const { id } = req.params;
        const { role, id: userId } = req.user;

        const result = await prisma.result.findUnique({
            where: { id: Number(id) },
            include: {
                student: { select: { id: true, name: true, email: true } },
                course: { select: { id: true, title: true, code: true } }
            }
        });

        if (!result) return res.status(404).json({ error: 'Result not found' });

        if (role === 'student') {
            if (result.studentId !== userId) return res.status(403).json({ error: 'Access denied' });
        }

        if (role === 'teacher') {
            const tp = await prisma.teacherProfile.findUnique({ where: { userId } });
            if (!tp || result.course.teacherId !== tp.id) return res.status(403).json({ error: 'Access denied' });
        }

        return res.json({ result });
    } catch (err) {
        console.error('Error fetching result by ID:', err);
        return res.status(500).json({ error: 'Server error' });
    }
};

// Update result (teacher who owns course OR admin)
exports.updateResult = async (req, res) => {
    try {
        const { id } = req.params;
        const { marks, grade, remarks } = req.body;
        const { role, id: userId } = req.user;

        const existing = await prisma.result.findUnique({ where: { id: Number(id) }, include: { course: true } });
        if (!existing) return res.status(404).json({ error: 'Result not found' });

        if (role === 'teacher') {
            const tp = await prisma.teacherProfile.findUnique({ where: { userId } });
            if (!tp || existing.course.teacherId !== tp.id) return res.status(403).json({ error: 'You cannot update this result' });
        } else if (role !== 'admin') {
            return res.status(403).json({ error: 'Only teacher or admin can update result' });
        }

        const updated = await prisma.result.update({
            where: { id: Number(id) },
            data: { marks, grade, remarks }
        });
        await createActivity({
            userId,
            action: 'update_result',
            entity: 'Result',
            entityId: updated.id,
            details: `Updated result ID=${id}, new marks=${marks}, grade=${grade}`,
            ip: req.ip
        });


        return res.json({ message: '✅ Result updated successfully', updated });
    } catch (err) {
        console.error('Error updating result:', err);
        return res.status(500).json({ error: 'Server error' });
    }
};

// Delete result (admin only)
exports.deleteResult = async (req, res) => {
    try {
        const { role } = req.user;
        const { id } = req.params;

        if (role !== 'admin') return res.status(403).json({ error: 'Only admin can delete results' });

        await prisma.result.delete({ where: { id: Number(id) } });
        await createActivity({
            userId: req.user.id,
            action: 'delete_result',
            entity: 'Result',
            entityId: Number(id),
            details: `Deleted result ID=${id}`,
            ip: req.ip
        });

        return res.json({ message: '🗑️ Result deleted successfully' });
    } catch (err) {
        console.error('Error deleting result:', err);
        return res.status(500).json({ error: 'Server error' });
    }
};

// Student's own results shortcut
exports.myResults = async (req, res) => {
    try {
        const { id: userId, role } = req.user;
        if (role !== 'student') return res.status(403).json({ error: 'Only students can access this' });

        const results = await prisma.result.findMany({
            where: { studentId: userId },
            include: { course: { select: { id: true, title: true, code: true } } },
            orderBy: { id: 'desc' }
        });

        return res.json({ results });
    } catch (err) {
        console.error('Error fetching my results:', err);
        return res.status(500).json({ error: 'Server error' });
    }
};
// Get results by course (teacher only)
exports.getResultsByCourse = async (req, res) => {
    try {
        const { id: userId, role } = req.user;
        const { courseId } = req.params;

        if (role !== 'teacher') {
            return res.status(403).json({ error: 'Only teachers can view results by course' });
        }

        const teacherProfile = await prisma.teacherProfile.findUnique({ where: { userId } });
        if (!teacherProfile) return res.status(404).json({ error: 'Teacher profile not found' });

        // Verify this course belongs to this teacher
        const course = await prisma.course.findUnique({
            where: { id: Number(courseId) },
        });

        if (!course || course.teacherId !== teacherProfile.id) {
            return res.status(403).json({ error: 'You are not assigned to this course' });
        }

        const results = await prisma.result.findMany({
            where: { courseId: Number(courseId) },
            include: {
                student: { select: { id: true, name: true, email: true } },
                course: { select: { id: true, title: true, code: true } }
            },
            orderBy: { id: 'desc' },
        });

        return res.json({ course, results });
    } catch (err) {
        console.error('Error fetching results by course:', err);
        return res.status(500).json({ error: 'Server error while fetching course results' });
    }
};
