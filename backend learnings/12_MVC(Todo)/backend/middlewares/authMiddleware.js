import jwt from "jsonwebtoken";
import { verifyToken } from "../services/tokenService";

export const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        if (!token) return res.status(400).json({ message: 'No token provided' });
    }

    try {

        const decodedUser= verifyToken(token);
        console.log("decodedUser ",decodedUser);
        
        req.user = decoded;
        next();
        
    } catch (error) {
        res.status(400).json({
            message: 'Invalid token'
        })
    }
}