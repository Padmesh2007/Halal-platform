// models/User.js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        email: { type: String, unique: true },
        password: String,
        role: { type: String, default: "SUPER_ADMIN" },

        lastLoginIP: String,
        allowedIPs: [String], // optional whitelist

        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

export default mongoose.model("User", UserSchema);
