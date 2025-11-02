/// src/routes/feeChallanRoutes.js
const express = require('express');
const router = express.Router();

const {
    createChallan,
    getStudentChallans,
    markAsPaid,
    generateChallanPDF,
    uploadPaymentProof,
    verifyPaymentProof,
    runOverdueNow

} = require('../controllers/feeChallanController');
const {
    createFeeStructure,
    updateFeeStructure,
    getAllFeeStructures
} = require('../controllers/feeStructureController');

// ✅ Routes
router.post('/create', createChallan);
router.get('/student/:studentId', getStudentChallans);
router.put('/:challanId/pay', markAsPaid);

// ✅ Generate challan PDF
router.get('/:challanId/pdf', generateChallanPDF);

// ✅ Upload payment proof (student)
router.put('/:challanId/upload-proof', uploadPaymentProof);

// ✅ Admin verifies payment proof
router.put('/:challanId/verify', verifyPaymentProof);
// ✅ Fee Structure routes
router.post('/structure/create', createFeeStructure);
router.put('/structure/:id', updateFeeStructure);
router.get('/structure/all', getAllFeeStructures);


module.exports = router;
