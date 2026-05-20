// routes/hospitalRoutes.js
import express from "express";
import { loginHospital, registerHospital } from "../controllers/hospitalAuthController.js";
import {
    createChangeRequest,
    getMyRequests,
} from "../controllers/changeRequestController.js";
import { getHospitalInquiries } from "../controllers/inquiryController.js";
import { protect, hospitalOnly, hospitalScope } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/login", loginHospital);
router.post("/register", registerHospital);

// Protected Hospital routes
router.post(
    "/change-request",
    protect,
    hospitalOnly,
    hospitalScope,
    createChangeRequest
);

router.get(
    "/change-requests",
    protect,
    hospitalOnly,
    hospitalScope,
    getMyRequests
);

router.get(
    "/inquiries",
    protect,
    hospitalOnly,
    (req, res, next) => {
        req.params.hospitalId = req.user.hospitalId;
        next();
    },
    getHospitalInquiries
);

export default router;
