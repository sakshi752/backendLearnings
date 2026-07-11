// express is used for conveniency and less confusion. 
const express = require("express");
const http = require("http");

const app = express();

app.get("/",(req,res)=>{
    res.send("hello this is home");
})

app.get("/about",(req,res)=>{
    if(req.query){
        res.send(`hellu this is about ${req.query.name}`);
    }else{
        res.send(`hellu this is about`);
    }
    
})

// const myServver = http.createServer(app);

app.listen(8000,()=>console.log("Server started")
)