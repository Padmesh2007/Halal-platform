import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
    );
};

export const generateRefreshToken = (user) => {
    return jwt.sign(
        { id: user._id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" }
    );
};

// Hospital Admin specific token (slightly different expiry or payload if needed)
export const generateHospitalToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            hospitalId: user.hospitalId,
            role: user.role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "15m" } // auto logout for hospital admin
    );
};
