import express from "express";
import { submitInquiry } from "../controllers/inquiryController.js";

const router = express.Router();

router.post("/submit-inquiry", submitInquiry);

export default router;
