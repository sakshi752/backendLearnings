import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { generateToken } from "../services/tokenService.js";
import User from "../modals/User.js";

export const register = async (req, res) => {
    try {
        const { name, email, password,role } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            })
        }

        const hashedPw = await bcrypt.hash(password, 10);

        const newUser = await User.create({ name, email, password: hashedPw,role });

        res.status(200).json({ message: 'User registered successfully' })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({

                message: "User doesnot exists"
            })
        }

        const isPwMatch = await bcrypt.compare(password, user.password);

        if (!isPwMatch) {
            return res.status(400).json({ message: "Password is invalid" });
        }

        const token = generateToken(user._id,user.email,user.role);

        res.status(200).json({
            token
            // user: {
            //     id: user._id,
            //     name: user.name,
            //     email: user.email
            // }
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}