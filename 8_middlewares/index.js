const express = require("express");

// 1. it is just a function which runs on each request .
// 2. you can have multiple middlewares 
// 3. execute any code
// 4. make changes to req and res objects
// 5. call the next middleware function in the stack
const app = express();
app.use(express.urlencoded({ extended: false }));

app.use((req,res,next)=>{
    console.log("middleware 1");
    req.uname = "sakshiii__7"
    next()
})

app.use((req,res,next)=>{
    console.log("middleware 2",req.uname);
    next()
})

app.get("/",(req,res)=>{
    // by this we can add headers to response
    res.header({name:"sakshi"})
    // to see req headers
    console.log(req.headers);
    
    res.json({
        msg:"hello"
    })
})

app.listen(8000, () => {
    console.log("server is running");
})