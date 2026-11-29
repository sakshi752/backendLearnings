const EventEmitter = require("events");
const emitter = new EventEmitter()

// on(eventName,[args]) --- create event
// emitter.on("GREET",(username,id)=>{
//     console.log(`hello world ${username} and the id is ${id}`);
// })

// cleaner way to accept arg
emitter.on("GREET",(args)=>{
    console.log(`hello world ${args.username} and the id is ${args.id}`);
})

// ------
// emit(eventName, [args]) --- execute event
// emitter.emit("GREET","sakshi","3y21837192")

// cleaner way to send args
emitter.emit("GREET",{username:"sakshi",id:"3y21837192"})