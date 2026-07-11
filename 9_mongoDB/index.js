const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: false }));

mongoose.connect('mongodb://localhost:27017/app1').then(() => console.log('DB connected')
).catch(err => console.log("error", err)
)

// schema
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    jobTitle: {
        type: String
    },
    gender: {
        type: String
    }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

app.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json({
            message: "Users fetched successfully",
            data: users
        })
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error });
    }
});
app.get("/:id", (req, res) => {
    try {
        const id = req.params.id;
        const user = User.findById(id);
        res.status(200).json({
            message: "User fetched successfully",
            data: user
        })
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error });
    }
})
app.post("/", async (req, res) => {

    const body = req.body;
    if(!body || !body.firstName || !body.lastName || !body.email || !body.gender || !body.jobTitle){
        return res.status(400).json({
            error:"All fields are required"
        })
    }

    await User.create({
        firstName:body.firstName,
        lastName:body.lastName,
        email:body.emial,
        gender:body.gender,
        jobTitle:body.jobTitle
    })

    return res.status(201).json({
      msg:"success"  
    })


});
app.patch("/", (req, res) => { });
app.delete("/", (req, res) => { });

app.listen(8000, () => {
    console.log("server is working");
})