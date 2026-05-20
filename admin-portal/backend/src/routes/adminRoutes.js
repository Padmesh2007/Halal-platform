// routes/adminRoutes.js
import express from "express";
import { login, register } from "../controllers/authController.js";
import {
    getAllChangeRequests,
    approveChangeRequest,
    rejectChangeRequest
} from "../controllers/adminActionController.js";
import { getAllInquiries, assignHospital } from "../controllers/inquiryController.js";
import { protect, superAdminOnly } from "../middleware/authMiddleware.js";
import Hospital from "../models/Hospital.js";

const router = express.Router();

// Public routes
router.post("/login", login);
router.post("/register", register);

// Protected Super Admin routes
router.get("/change-requests", protect, superAdminOnly, getAllChangeRequests);
router.post("/approve/:id", protect, superAdminOnly, approveChangeRequest);
router.post("/reject/:id", protect, superAdminOnly, rejectChangeRequest);

// Inquiry management
router.get("/inquiries", protect, superAdminOnly, getAllInquiries);
router.post("/assign/:id", protect, superAdminOnly, assignHospital);

// Hospital list for assignment
router.get("/hospitals", protect, superAdminOnly, async (req, res) => {
    try {
        const hospitals = await Hospital.find({ isActive: true }).select("name email contactNumber address city country").sort({ name: 1 });
        res.json(hospitals);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;

