const express = require("express");
const router = express.Router();
const payrollController = require("../controllers/payrollController");

// CRUD
router.post("/", payrollController.createPayroll);
router.get("/", payrollController.getAllPayrolls);
router.get("/summary", payrollController.getPayrollSummary);
router.get("/analytics", payrollController.getPayrollAnalytics);
router.get("/filter", payrollController.filterPayroll);
router.get("/:id", payrollController.getPayrollById);
router.put("/:id", payrollController.updatePayroll);
router.patch("/:id/pay", payrollController.markAsPaid);
router.delete("/:id", payrollController.deletePayroll);
router.patch("/bulk-pay", payrollController.markAllAsPaid);
router.get("/report/monthly", payrollController.generateMonthlyPayrollReport);






module.exports = router;
