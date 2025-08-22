const { read_file, write_file } = require("../fs/Systeam");
const uuid = require("uuid");

const getAllTodos = async (req, res) => {
    try{
        const todos = read_file("todos.json")

        res.status(200).json(todos)
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

const addTodo = async (req, res) => {
    try{
        const {title} = req.body
        const todos = read_file("todos.json")

        todos.push({
            id: uuid.v4(),
            title,
            createById: req.user.id
        })  
        
        write_file("todos.json", todos)
        res.status(201).json({message: "Added new todo"})

    }catch(error){
        res.status(500).json({message: error.message})
    }
}

const getOneTodo = async (req, res) => {
    try{
        const {id} = req.params
        const todos = read_file("todos.json")

        const foundedTodo = todos.find((item) => item.id === id)
        if (!foundedTodo) {
            res.status(404).json({message: "Todo not found"})
        }

        res.status(200).json(foundedTodo)

    }catch(error){
        res.status(500).json({message: error.message})
    }
}

const updateTodo = async (req, res) => {
    try{
        const {title} = req.body
        const todos = read_file("todos.json")

        const foundedTodo = todos.find((item) => item.id === req.params.id)
        if (!foundedTodo) {
            res.status(404).json({message: "Todo not found"})
        }

        if (foundedTodo.createById !== req.user.id) {
           return  res.status(403).json({message: "Siz egasi emassiz"})
        }

        todos.forEach((item) => {
            if (item.id === req.params.id) {
                item.title = title ? title : item.title
            }
        })
        
        write_file("todos.json", todos)
        res.status(201).json({message: "Updated todo"})

    }catch(error){
        res.status(500).json({message: error.message})
    }
}

const deleteTodo = async (req, res) => {
    try{
        const todos = read_file("todos.json")

        const foundedTodo = todos.find((item) => item.id === req.params.id)
        if (!foundedTodo) {
            res.status(404).json({message: "Todo not found"})
        }

        if (foundedTodo.createById !== req.user.id) {
           return  res.status(403).json({message: "Siz egasi emassiz"})
        }


        todos.forEach((item, idx) => {
            if (item.id === req.params.id) {
                todos.splice(idx, 1)
            }
        })
        write_file("todos.json", todos)
        res.status(201).json({message: "Deleted todo"})
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

module.exports = {
    getAllTodos,
    addTodo,
    getOneTodo,
    updateTodo,
    deleteTodo
}