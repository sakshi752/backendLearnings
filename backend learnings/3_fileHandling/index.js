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

// fs.appendFileSync("./text.txt",`hey there ${new Date().toDateString()}`);

// fs.cpSync("./text.txt","./copy.txt")

// to delete copy.txt
// fs.unlinkSync("./copy.txt")
// fs.statSync("./text.txt")

// create folders synchronously 
fs.mkdirSync("my folder")
console.log("hello")
// It creates a folder synchronously.
// Node.js waits until the folder creation finishes.
// The next line executes only after the operation completes.
// It blocks the event loop while the operation is running.

// create folders asynchronously
fs.mkdir("myFolder1",(err) => {
    if(err) throw err
    console.log("Folder created")
} )
console.log("Hello");