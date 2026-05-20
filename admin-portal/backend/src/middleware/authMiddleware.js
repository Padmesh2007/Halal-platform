import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({ message: "No token, authorization denied" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: "Token is not valid" });
    }
};

export const superAdminOnly = (req, res, next) => {
    if (req.user && req.user.role === "SUPER_ADMIN") {
        next();
    } else {
        res.status(403).json({ message: "Access denied. Super Admin only." });
    }
};

export const hospitalOnly = (req, res, next) => {
    if (req.user && req.user.role === "HOSPITAL_ADMIN") {
        next();
    } else {
        res.status(403).json({ message: "Access denied. Hospital Admin only." });
    }
};

export const hospitalScope = (req, res, next) => {
    if (!req.user.hospitalId) {
        return res.status(403).json({ message: "Hospital ID missing from token" });
    }
    req.hospitalId = req.user.hospitalId;
    next();
};
