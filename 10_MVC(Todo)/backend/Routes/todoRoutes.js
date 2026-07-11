import express from "express"
import { addTodo, deleteTodo, editTodo, getTodo, getTodos } from "../Controllers/todoController.js"

const router = express.Router()

router.get("/",getTodos);
router.get("/:id",getTodo);
router.post("/",addTodo);
router.delete("/:id",deleteTodo);
router.patch("/",editTodo)

export default router;