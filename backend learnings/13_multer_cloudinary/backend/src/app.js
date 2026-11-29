import express from "express";
import cors from "cors";

const app = express();

app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}))


app.use(cors({
    origin: "http://localhost:5173", // Your frontend URL
    methods: ["GET", "POST","PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));