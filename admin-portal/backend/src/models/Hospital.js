// models/Hospital.js
import mongoose from "mongoose";

const HospitalSchema = new mongoose.Schema({
    name: String,
    description: String,
    banner: String,
    address: String,
    location: {
        lat: Number,
        lng: Number
    },
    contactNumber: String,
    email: String,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Hospital", HospitalSchema);
