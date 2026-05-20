import mongoose from "mongoose";

const InquirySchema = new mongoose.Schema({
    patientName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    condition: { type: String },
    message: { type: String },
    status: {
        type: String,
        enum: ["new", "assigned", "completed", "rejected"],
        default: "new"
    },
    hospitalId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital",
        default: null
    }
}, { timestamps: true });

export default mongoose.model("Inquiry", InquirySchema);
