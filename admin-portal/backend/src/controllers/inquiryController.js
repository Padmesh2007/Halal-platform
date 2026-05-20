import Inquiry from "../models/Inquiry.js";
import "../models/Hospital.js"; // Required for populate('hospitalId')

export const submitInquiry = async (req, res) => {
    try {
        const inquiry = new Inquiry(req.body);
        await inquiry.save();
        res.status(201).json({ message: "Inquiry submitted successfully", inquiry });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getAllInquiries = async (req, res) => {
    try {
        const inquiries = await Inquiry.find().populate("hospitalId", "name").sort({ createdAt: -1 });
        res.json(inquiries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const assignHospital = async (req, res) => {
    try {
        const { id } = req.params;
        const { hospitalId } = req.body;
        const inquiry = await Inquiry.findByIdAndUpdate(id, { hospitalId, status: "assigned" }, { new: true });
        res.json(inquiry);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getHospitalInquiries = async (req, res) => {
    try {
        const { hospitalId } = req.params;
        const inquiries = await Inquiry.find({ hospitalId }).sort({ createdAt: -1 });
        res.json(inquiries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};