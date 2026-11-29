import express from 'express';
import publicRoutes from "./routes/publicRoutes.js"
import privateRoutes from "./routes/privateRoutes.js"
import fs from "fs"
import path from "path";
import { fileURLToPath } from "url";
import logMiddleware from './middleware/logMiddleware.js';
import authMiddleware from './middleware/authMiddleware.js';

const app = express();
const PORT = 8000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

if (!fs.existsSync(path.join(__dirname, "logs"))) {
    fs.mkdirSync(path.join(__dirname, "logs"))
}

app.use(logMiddleware)

// inbuilt middleware
app.use(express.json())

// middleware to routes
app.use("/public", publicRoutes)
app.use("/private", authMiddleware,privateRoutes)

app.listen(PORT, () => {
    console.log("server is running");
})