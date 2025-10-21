import { useState } from "react";
import Todo from "./components/Todo";
// import Todo from "./component/Todo.jsx";

function App() {
  //I want heading, input box, bottob and list of nodes
  //The list of todes and input field
  //
  const [todoText, setTodoText] = useState("");
  const [todo, setTodos] = useState([]);

  function handleAddTodo() {
    // const updatedList = prevTodos.concat(todoText);
    setTodos((prevTodos) => prevTodos.concat(todoText));
    setTodoText("");
  }

  function handleDelete(index) {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>My Todo Tracker</h1>
      <input
        type="text"
        value={todoText}
        placeholder="Enter Your Todo List"
        onChange={(e) => setTodoText(e.target.value)}
      />
      <button onClick={handleAddTodo}>Add Todo</button>

      <hr />
      <ul>
        {todo.map((todo, index) => (
          <Todo key={index} text={todo} onDelete={() => handleDelete(index)} />
        ))}
      </ul>
    </div>
  );
}

export default App;
