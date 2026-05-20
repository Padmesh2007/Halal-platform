// scripts/seedAdmin.js
import mongoose from "mongoose";
import User from "../src/models/User.js";
import { hashPassword } from "../src/utils/hash.js";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/healthcare_command_center";

const seedAdmin = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB for seeding...");

        const email = "admin@halalmedical.com";
        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("Admin user already exists.");
        } else {
            const password = "Password123!"; // Default password
            const hashedPassword = await hashPassword(password);

            const newAdmin = new User({
                email,
                password: hashedPassword,
                role: "SUPER_ADMIN",
                isActive: true
            });

            await newAdmin.save();
            console.log(`✅ Super Admin created: ${email} / ${password}`);
        }

        process.exit(0);
    } catch (err) {
        console.error("❌ Seeding error:", err);
        process.exit(1);
    }
};

seedAdmin();
