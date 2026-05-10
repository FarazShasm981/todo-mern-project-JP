import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
  text: {
    type: String,
    require: true,
  },
});

const AddTodo = mongoose.model("NewTodo",TodoSchema);
export default AddTodo;