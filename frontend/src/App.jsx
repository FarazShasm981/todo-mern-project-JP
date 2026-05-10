import "./App.css";
import Todo from "./components/Todo";
import { useEffect, useState } from "react";
import { addTodo, deleteTodo, getAllTodo, updateTodo } from "./utils/HandleApis";


function App() {
  const [todo, setTodo] = useState([]);
  const [text, setText] = useState("");
  const [updating,setUpdating] = useState(false);
  const [todoId,setTodoId] = useState('')

  useEffect(() => {
    getAllTodo(setTodo);
  }, []);
  
  const updateMode = (_id,text)=>{
    setUpdating(true)
    setText(text)
    setTodoId(_id)
  }


  return (
    <div className="App">
      <div className="container">
        <h1>To Do Application</h1>
        <div className="top">
          <input
            type="text"
            placeholder="Enter Today`s Todo"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            className="add"
            onClick={updating ? () =>  updateTodo(todoId,text,setTodo,setText,setUpdating) : ()=> addTodo(text, setText, setTodo)}
          >
            {updating ? "Update" : "Add"}
        
          </button>
        </div>
        <div className="todo_list">
          {todo.map((e) => {
            return <Todo key={e._id} text={e.text} updateMode={()=>updateMode(e._id,e.text)} deleteTodo={()=> deleteTodo(e._id,setTodo)}/>;
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
