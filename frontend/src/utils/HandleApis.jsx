import React from "react";
import axios from "axios";

const baseUrl = import.meta.env.VITE_BASEURL || "/api";

const getAllTodo = (setTodo) => {
  axios.get(baseUrl).then(({ data }) => {
    console.log(data);
    setTodo(data);
  });
};
const addTodo = (text, setText, setTodo) => {
  //  console.log(text);
//   if (!text.trim()) return alert("Please Add Something To Do");

  axios
    .post(`${baseUrl}/savetodo`, { text })
    .then((data) => {
      console.log(data);
      setText("");
      getAllTodo(setTodo);
    })
    .catch((err) => console.log(err));
};
const updateTodo = (todoId, text, setTodo, setText, setUpdating) => {
  //  console.log(text);

  axios
    .put(`${baseUrl}/updatetodo`, { _id: todoId, text })
    .then(() => {
      setText("");
      setUpdating(false);
      getAllTodo(setTodo);
    })
    .catch((err) => console.log(err));
};

const deleteTodo = (_id,setTodo) => {
  //  console.log(text);

  axios
    .delete(`${baseUrl}/deletetodo`, { data: {_id} })
    .then((data) => {
        console.log(data);
        
      getAllTodo(setTodo);
    })
    .catch((err) => console.log(err));
}; 
export { getAllTodo, addTodo, updateTodo,deleteTodo };
