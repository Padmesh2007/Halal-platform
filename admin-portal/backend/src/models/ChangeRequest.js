// models/ChangeRequest.js
import mongoose from "mongoose";

const ChangeRequestSchema = new mongoose.Schema(
    {
        hospitalId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hospital"
        },

        type: {
            type: String,
            enum: ["doctor", "profile", "department", "announcement"]
        },

        currentData: Object,
        proposedData: Object,

        status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending",
        },

        submittedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "HospitalUser"
        },
    },
    { timestamps: true }
);

export default mongoose.model("ChangeRequest", ChangeRequestSchema);
