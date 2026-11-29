const EventEmitter = require("events");
const userEmitter = new EventEmitter()

let count = 0;

const eventCounts = {
    login:0,
    logout:0,
    update:0,
    purchase:0
}

// creating events
userEmitter.on("LOGIN",(username)=>{
    console.log(`${username} loggedin successfully`);
    eventCounts.login++;
})

userEmitter.on("LOGOUT",(username)=>{
    console.log(`${username} loggedout successfully`);
    eventCounts.logout++;
})

userEmitter.on("PURCHASE",(args)=>{
    console.log(`${args.username} purchased ${args.item}`);
    eventCounts.purchase++;
})

userEmitter.on("PROFILE_UPDATE",(args)=>{
    console.log(`${args.username} updated ${args.field} successfully`);
    eventCounts.update++;
})

userEmitter.on("SUMMARY",()=>{
    console.log("\n Event Summary");
    console.log(`Logins :${eventCounts.login}`);
    console.log(`Logout :${eventCounts.logout}`);
    console.log(`Update :${eventCounts.update}`);
    console.log(`Purchase :${eventCounts.purchase}`);
    
})

// execute events

userEmitter.emit("LOGIN","Sakshi")
userEmitter.emit("LOGOUT","Sakshi")
userEmitter.emit("PURCHASE",{username:"Sakshi",item:"blush"})
userEmitter.emit("PROFILE_UPDATE",{username:"Sakshi",field:"name"})
userEmitter.emit("SUMMARY")