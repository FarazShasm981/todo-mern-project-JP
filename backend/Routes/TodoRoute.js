import { Router } from "express";
import { deleteTodo, getTodo, saveTodo, updateTodo } from "../controllers/ToDoController.js";
const routes = Router();

routes.get('/',getTodo)
routes.post('/savetodo',saveTodo)
routes.put('/updatetodo',updateTodo)
routes.delete('/deletetodo',deleteTodo)

export default routes;