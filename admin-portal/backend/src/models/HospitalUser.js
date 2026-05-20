// models/HospitalUser.js
import mongoose from "mongoose";

const HospitalUserSchema = new mongoose.Schema({
    mobile: { type: String, unique: true },
    password: String,

    hospitalId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital",
    },

    role: { type: String, default: "HOSPITAL_ADMIN" },
}, { timestamps: true });

export default mongoose.model("HospitalUser", HospitalUserSchema);
