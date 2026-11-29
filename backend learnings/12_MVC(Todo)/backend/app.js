import express from "express";
import { authMiddleware } from "./middlewares/authMiddleware.js";
import todoRoutes from "./routes/todoRoutes.js";
import authRoutes from "./routes/authRoutes.js"
import cors from "cors";

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true})) 

app.use(cors({
    origin: "http://localhost:5173", // Your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use("/api/user",authRoutes)
app.use("/api/todos",authMiddleware,todoRoutes)

export default app;