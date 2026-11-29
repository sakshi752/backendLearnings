const express = require("express");

// 1. middlewares are just functions which runs on each request .
// 2. you can have multiple middlewares 
// 3. execute any code
// 4. it can make changes to req and res objects
// 5. call the next middleware function in the stack using next
// they are be used for authetication, error handling, logging etc
// types of middleware are : 1. global middleware , 2. specific routes middleware, 3. inbuilt middleware
const app = express();
// below is inbuilt middleware
app.use(express.urlencoded({ extended: false }));

// it will execute only where it is present in a specific route
const specificMiddleware = (req,res,next)=>{
    console.log("specific middleware");
    
}

// below two are global middleware
app.use((req,res,next)=>{
    console.log("middleware 1");
    req.uname = "sakshiii__7"
    next()
})


app.use((req,res,next)=>{
    console.log("middleware 2",req.uname);
    next()
})

app.get("/",specificMiddleware,(req,res)=>{
    // by this we can add headers to response
    res.header({name:"sakshi"})
    // to see req headers
    console.log(req.headers);
    
    res.json({
        msg:"hello"
    })
})
app.get("/users",(req,res)=>{
    res.send("hey")
})

app.listen(8000, () => {
    console.log("server is running");
})