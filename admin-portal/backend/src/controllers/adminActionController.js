// controllers/adminActionController.js
import ChangeRequest from "../models/ChangeRequest.js";

export const getAllChangeRequests = async (req, res) => {
    try {
        const requests = await ChangeRequest.find()
            .populate("hospitalId", "name")
            .populate("submittedBy", "mobile")
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const approveChangeRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const request = await ChangeRequest.findById(id);

        if (!request) return res.status(404).json({ message: "Request not found" });
        if (request.status !== "pending") return res.status(400).json({ message: "Request already processed" });

        request.status = "approved";
        await request.save();

        // Logic to apply changes to the actual Hospital/Doctor/etc models would go here
        // For now, we just mark it as approved

        res.json({ message: "Request approved successfully", request });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const rejectChangeRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const { reason } = req.body;
        const request = await ChangeRequest.findById(id);

        if (!request) return res.status(404).json({ message: "Request not found" });
        if (request.status !== "pending") return res.status(400).json({ message: "Request already processed" });

        request.status = "rejected";
        // We could add a 'rejectionReason' field to the model if needed
        await request.save();

        res.json({ message: "Request rejected successfully", request });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
