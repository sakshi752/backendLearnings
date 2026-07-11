import Todo from "../modals/Todo.js";

export const getTodos = async (req, res) => {
    try {
        const userId = req.user?.id
        const todos = await Todo.find({createdBy:userId});
        res.status(200).json({
            message: "success",
            data: todos
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const getTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await Todo.find({ _id: id });
        console.log("tod ",todo);
        
        res.status(200).json({
            data: todo,
            message: "success"
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const addTodo = async (req, res) => {
    try {
        const { todo, isCompleted } = req.body;
        const userId = req.user.id;

        const newTodo = new Todo({
            todo,
            isCompleted,
            createdBy: userId
        })

        await newTodo.save();
        res.status(200).json({
            message: "todo added successfully"
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const deleteTodo = await Todo.findByIdAndDelete(id)

        res.status(200).json({
            message: "todo deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const editTodo = async (req, res) => {
    try {
     
        const { id,todo, isCompleted } = req.body;
       
         const updatedTodo = await Todo.findByIdAndUpdate(
            { _id: id },
            {
                todo,
                isCompleted
            },
            {
                new: true,          // Returns the updated document
                runValidators: true // Runs schema validations
            }
        );
        console.log("upads ",updatedTodo);
        
        if (!updatedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json({
            message: "success"
        });

    } catch (error) {
 res.status(500).json({
            message: error.message
        })
    }
}