import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    todo: { type: String, required: true },
    isCompleted: {
        type: Number,
        enum: [0, 1],
        default: 0
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, { timestamps: true })

const Todo = mongoose.model('Todo', todoSchema)
export default Todo;