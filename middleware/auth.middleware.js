import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
    try {
        const token = req.headers["authorization"];

        if (!token) {
            return res.status(403).json({ message: "Token required" });
        }

        const decoded = jwt.verify(token, "secretkey");

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
};