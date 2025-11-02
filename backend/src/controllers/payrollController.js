const { PrismaClient } = require("@prisma/client");
const { generatePayrollPDF } = require("../utils/pdfGenerator");
const { sendPayrollEmail } = require("../utils/mailer");

const prisma = new PrismaClient();

// CREATE payroll
exports.createPayroll = async (req, res) => {
    try {
        const { staffId, month, year, basicSalary, allowances, deductions, totalSalary } = req.body;
        const payroll = await prisma.payroll.create({
            data: { staffId, month, year, basicSalary, allowances, deductions, totalSalary }
        });
        res.status(201).json(payroll);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET all payrolls
exports.getAllPayrolls = async (req, res) => {
    try {
        const payrolls = await prisma.payroll.findMany({
            include: { staff: true },
            orderBy: { createdAt: "desc" }
        });
        res.json(payrolls);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET by ID
exports.getPayrollById = async (req, res) => {
    try {
        const { id } = req.params;
        const payroll = await prisma.payroll.findUnique({ where: { id: Number(id) }, include: { staff: true } });
        res.json(payroll);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// UPDATE payroll
exports.updatePayroll = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const payroll = await prisma.payroll.update({ where: { id: Number(id) }, data });
        res.json(payroll);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// MARK as Paid (Enhancement: Add Expense)
exports.markAsPaid = async (req, res) => {
    try {
        const { id } = req.params;
        const payroll = await prisma.payroll.update({
            where: { id: Number(id) },
            data: { paid: true, paidAt: new Date() },
            include: { staff: true }

        });

        // Create corresponding expense automatically
        await prisma.expense.create({
            data: {
                category: "Salary",
                amount: payroll.totalSalary,
                description: `Salary for ${payroll.staffId} - ${payroll.month}/${payroll.year}`,
                date: payroll.paidAt,
                createdById: 1 // admin ID (adjust as needed)
            }
        });
        // 3️⃣ Generate PDF
        const pdfPath = await generatePayrollPDF(payroll, payroll.staff);
        // 3.1️⃣ Send payroll email to staff (non-blocking idea below)
        try {
            // ensure staff has an email
            const recipientEmail = payroll.staff?.user?.email;

            if (recipientEmail) {
                const result = await sendPayrollEmail({
                    to: recipientEmail,
                    staffName: payroll.staff.name,
                    payroll,
                    pdfPath, // attach generated file
                });
                // optional: log preview url for development
                if (result.previewUrl) {
                    console.log("Ethereal preview URL:", result.previewUrl);
                }
            } else {
                console.warn("No staff email found for payroll id", payroll.id);
            }
        } catch (mailErr) {
            console.error("Failed to send payroll email:", mailErr);
            // do NOT fail the whole request — we already completed DB updates
        }

        res.json({
            payroll,
            message: "Payroll marked as paid, expense recorded & PDF generated.",
            pdfPath, // return path so frontend can download
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// MARK ALL as Paid for a month/year + Expenses + PDFs
exports.markAllAsPaid = async (req, res) => {
    try {
        const { month, year } = req.body;

        if (!month || !year) {
            return res.status(400).json({ error: "Please provide month and year." });
        }

        const payrolls = await prisma.payroll.findMany({
            where: { month: Number(month), year: Number(year), paid: false },
            include: { staff: true },
        });

        if (payrolls.length === 0) {
            return res.status(404).json({ message: "No unpaid payrolls found." });
        }

        const results = [];

        for (const payroll of payrolls) {
            const updated = await prisma.payroll.update({
                where: { id: payroll.id },
                data: { paid: true, paidAt: new Date() },
                include: { staff: true },
            });

            await prisma.expense.create({
                data: {
                    category: "Salary",
                    amount: updated.totalSalary,
                    description: `Salary for ${updated.staff.name || updated.staffId} - ${updated.month}/${updated.year}`,
                    date: updated.paidAt,
                    createdById: 1,
                },
            });

            const pdfPath = await generatePayrollPDF(updated, updated.staff);
            results.push({ payroll: updated, pdfPath });
        }

        res.json({
            message: `Paid ${results.length} payroll(s) for ${month}/${year}.`,
            results,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
const fs = require("fs");
const path = require("path");

// MONTHLY PAYROLL REPORT PDF
exports.generateMonthlyPayrollReport = async (req, res) => {
    try {
        const { month, year } = req.query;

        if (!month || !year) {
            return res.status(400).json({ error: "Please provide month and year." });
        }

        const payrolls = await prisma.payroll.findMany({
            where: { month: Number(month), year: Number(year) },
            include: { staff: true },
            orderBy: { staffId: "asc" },
        });

        if (payrolls.length === 0) {
            return res.status(404).json({ message: "No payrolls found for this month/year." });
        }

        let content = `Payroll Report - ${month}/${year}\n\n`;
        let totalPaid = 0;
        let totalPending = 0;

        for (const p of payrolls) {
            content += `Staff: ${p.staff.name || p.staffId}, Total Salary: ${p.totalSalary}, Paid: ${p.paid}\n`;
            if (p.paid) totalPaid += p.totalSalary;
            else totalPending += p.totalSalary;
        }

        content += `\nTotal Paid: ${totalPaid}\nTotal Pending: ${totalPending}\n`;

        const pdfsDir = path.join(__dirname, "..", "pdfs");
        if (!fs.existsSync(pdfsDir)) fs.mkdirSync(pdfsDir);

        const filePath = path.join(pdfsDir, `PayrollReport_${month}_${year}.txt`);
        fs.writeFileSync(filePath, content);

        res.json({ message: "Monthly payroll report generated.", pdfPath: filePath });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE payroll
exports.deletePayroll = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.payroll.delete({ where: { id: Number(id) } });
        res.json({ message: "Payroll deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// ======== PAYROLL SUMMARY =========
exports.getPayrollSummary = async (req, res) => {
    try {
        const totalEmployees = await prisma.payroll.count();
        const paidCount = await prisma.payroll.count({ where: { paid: true } });
        const unpaidCount = totalEmployees - paidCount;

        const totalPaidAmount = await prisma.payroll.aggregate({
            _sum: { totalSalary: true },
            where: { paid: true },
        });

        const totalPendingAmount = await prisma.payroll.aggregate({
            _sum: { totalSalary: true },
            where: { paid: false },
        });

        res.json({
            totalEmployees,
            paidCount,
            unpaidCount,
            totalPaidAmount: totalPaidAmount._sum.totalSalary || 0,
            totalPendingAmount: totalPendingAmount._sum.totalSalary || 0,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ======== FILTER PAYROLL BY MONTH/YEAR =========
exports.filterPayroll = async (req, res) => {
    try {
        const { month, year } = req.query;

        if (!month || !year) {
            return res.status(400).json({ error: "Please provide month and year." });
        }

        const payrolls = await prisma.payroll.findMany({
            where: {
                month: Number(month),
                year: Number(year),
            },
            include: { staff: true },
            orderBy: { createdAt: "desc" },
        });

        if (payrolls.length === 0) {
            return res.status(404).json({ message: "No payrolls found for given month/year." });
        }

        res.json(payrolls);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// ===== PAYROLL DASHBOARD / ANALYTICS =====
exports.getPayrollAnalytics = async (req, res) => {
    try {
        const totalPayrolls = await prisma.payroll.count();
        const totalPaid = await prisma.payroll.count({ where: { paid: true } });
        const totalUnpaid = totalPayrolls - totalPaid;

        const totalAmountPaid = await prisma.payroll.aggregate({
            _sum: { totalSalary: true },
            where: { paid: true },
        });

        const totalAmountPending = await prisma.payroll.aggregate({
            _sum: { totalSalary: true },
            where: { paid: false },
        });

        const avgSalary = await prisma.payroll.aggregate({
            _avg: { totalSalary: true },
        });

        res.json({
            totalPayrolls,
            totalPaid,
            totalUnpaid,
            totalAmountPaid: totalAmountPaid._sum.totalSalary || 0,
            totalAmountPending: totalAmountPending._sum.totalSalary || 0,
            averageSalary: avgSalary._avg.totalSalary || 0,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

