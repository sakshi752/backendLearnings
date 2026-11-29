import express from "express";
import { generateToken } from "../utils/tokens.js";

const router = express.Router()

router.get("/generate-token",(req,res)=>{
    const token = generateToken()

    res.status(200).send({
        message:"Token generated successfully",
        token
    })
})

router.get("/",(req,res)=>{
    res.status(200).send({
        message:"welcome"
    })
})

export default router;