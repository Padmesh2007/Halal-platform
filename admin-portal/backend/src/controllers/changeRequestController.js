// controllers/changeRequestController.js
import ChangeRequest from "../models/ChangeRequest.js";

export const createChangeRequest = async (req, res) => {
    try {
        const { type, currentData, proposedData } = req.body;

        const request = await ChangeRequest.create({
            hospitalId: req.hospitalId,
            type,
            currentData,
            proposedData,
            submittedBy: req.user.id,
        });

        res.status(201).json(request);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getMyRequests = async (req, res) => {
    try {
        const requests = await ChangeRequest.find({
            hospitalId: req.hospitalId,
        }).sort({ createdAt: -1 });

        res.json(requests);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
