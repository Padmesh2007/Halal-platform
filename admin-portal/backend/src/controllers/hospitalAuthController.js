// controllers/hospitalAuthController.js
import HospitalUser from "../models/HospitalUser.js";
import Hospital from "../models/Hospital.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { generateHospitalToken } from "../utils/jwt.js";

export const registerHospital = async (req, res) => {
    try {
        const { mobile, password, hospitalName, city, country } = req.body;

        if (!mobile || !password || !hospitalName) {
            return res.status(400).json({ message: "Mobile, password, and hospital name are required" });
        }

        // Check if mobile already exists
        const existingUser = await HospitalUser.findOne({ mobile });
        if (existingUser) {
            return res.status(409).json({ message: "An account with this mobile already exists" });
        }

        // Create the Hospital entry
        const hospital = new Hospital({
            name: hospitalName,
            city: city || "",
            country: country || "",
            isActive: true,
        });
        await hospital.save();

        // Create the HospitalUser linked to this hospital
        const hashedPassword = await hashPassword(password);
        const hospitalUser = new HospitalUser({
            mobile,
            password: hashedPassword,
            hospitalId: hospital._id,
            role: "HOSPITAL_ADMIN",
        });
        await hospitalUser.save();

        const token = generateHospitalToken(hospitalUser);

        res.status(201).json({
            token,
            user: {
                id: hospitalUser._id,
                mobile: hospitalUser.mobile,
                hospitalId: hospital._id,
                hospitalName: hospital.name,
                role: hospitalUser.role,
            },
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const loginHospital = async (req, res) => {
    try {
        const { mobile, password } = req.body;

        const user = await HospitalUser.findOne({ mobile }).populate("hospitalId", "name");
        if (!user) return res.status(401).json({ message: "Invalid credentials" });

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

        const token = generateHospitalToken(user);

        res.json({
            token,
            user: {
                id: user._id,
                mobile: user.mobile,
                hospitalId: user.hospitalId?._id || user.hospitalId,
                hospitalName: user.hospitalId?.name || "",
                role: user.role,
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
