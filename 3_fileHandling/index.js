// built in module
const fs = require("fs");
// sync write
// fs.writeFileSync('./text.txt',"hello write sync");

// async write
// fs.writeFile('./text.txt',"hello write async",(err)=>{});

// sync read
// const res = fs.readFileSync("./readText.txt","utf-8");

// console.log("sync ",res)

// async read
// fs.readFile("./readText.txt","utf-8",(err,result)=>{
//     if (err) {
//         console.log("Error",err);
//     }else{
//         console.log(result);
        
//     }
// })

fs.appendFileSync("./text.txt","hey there");

fs.cpSync("./text.txt","./copy.txt")

// to delete copy.txt
fs.unlinkSync("./copy.txt")
fs.statSync("./text.txt")