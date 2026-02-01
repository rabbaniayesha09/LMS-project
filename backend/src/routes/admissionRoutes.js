const express = require("express");
const router = express.Router();

const { createApplication } = require("../controllers/admissionController");
const admissionAdminController = require("../controllers/admissionAdminController");
const {
    updateAdmissionStatus
} = require("../controllers/admissionStatusController");

// Public – Apply Now
router.post("/apply", createApplication);

// Admin – List all applications
router.get("/applications", admissionAdminController.getAllApplications);
router.patch(
    "/:id/status",
    updateAdmissionStatus
);

module.exports = router;
