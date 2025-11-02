// src/routes/resultRoutes.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/resultController');
const { authMiddleware, requireRole } = require('../middlewares/authMiddleware');


// teacher or admin posts result
router.post('/', authMiddleware, requireRole(['teacher', 'admin']), ctrl.createResult);

// get results (list) - authMiddleware handles role inside controller as well
router.get('/', authMiddleware, ctrl.getAllResults);

// get my results (student)
router.get('/my', authMiddleware, requireRole('student'), ctrl.myResults);

// get single result (by id)
router.get('/:id', authMiddleware, ctrl.getResultById);

// update result (teacher/admin)
router.put('/:id', authMiddleware, requireRole(['teacher', 'admin']), ctrl.updateResult);

// delete result (admin only)
router.delete('/:id', authMiddleware, requireRole('admin'), ctrl.deleteResult);
// Teacher: get results by course
router.get('/course/:courseId', authMiddleware, ctrl.getResultsByCourse);


module.exports = router;
