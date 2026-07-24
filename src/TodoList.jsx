 import { useState } from "react";
 import { v4 as uuidv4 } from 'uuid';
 import "./TodoList.css";

 function TodoList() {
  let [todos, setTodos] = useState([{task: "sample-task", id: uuidv4()}]);
let [newTodo, setNewTodo] = useState("");

let addNewTask = () => {
setTodos((prevTodos) => {
  return [...todos, {task: newTodo, id: uuidv4()}];
});
setNewTodo("");
};

let updateTodoValue = (event) => {
setNewTodo(event.target.value);
};

let deleteTodo = (id) => {
setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));
};

let upperCaseAll = () => {
  setTodos((prevTodos) => (
    prevTodos.map((todo) => { 
    return {
      ...todo,
      task: todo.task.toUpperCase(),
    };
  })
));
};

  return (
    <div className="container">
      <input type="text" className="input" placeholder="add a task" value={newTodo} onChange={updateTodoValue}></input>
      <br></br><br></br>
      <button className="add-task" onClick={addNewTask}>Add Task</button>
      <br></br> <br></br>
      <hr></hr>
      <h4>Todo List</h4>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span> {todo.task} </span>
            &nbsp;&nbsp;&nbsp;
            <input className="checkbox"
    type="checkbox"
    onChange={() => deleteTodo(todo.id)}
  />
            </li>
        ))}
      </ul>
       <br></br>
       <button className="uppercase" onClick={upperCaseAll}>UpperCaseAll</button>
    </div>
  );
}

export default TodoList;