import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: Number,
        enum: [0, 1], // 0 - admin , 1 - user
        default: 0
    }
});

const User = mongoose.model("User", userSchema);

export default User;