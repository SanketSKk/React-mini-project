import { useState } from "react";
import Todo from "./components/Todo";
// import Todo from "./component/Todo.jsx";

function App() {
  const [todoText, setTodoText] = useState(""); // For input field
  const [todos, setTodos] = useState([]); // For list of todos

  function handleAddTodo() {
    if (todoText.trim() === "") {
      alert("Please enter a todo!");
      return;
    }

    setTodos((prevTodos) => {
      [...prevTodos, todoText];
    });
    setTodoText(""); // Clear input after adding
  }

  function handleDeleteTodo(index) {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>My Todo Tracker</h1>

      <input
        type="text"
        value={todoText}
        placeholder="Enter a todo..."
        onChange={(e) => setTodoText(e.target.value)}
      />
      <button onClick={handleAddTodo}>Add Todo</button>

      <hr />

      {todos.length === 0 ? (
        <p>No todos yet!</p>
      ) : (
        <ul>
          {/* <Todo/> */}
          {todos.map((todo, index) => (
            <Todo
              key={index}
              text={todo}
              onDelete={() => handleDeleteTodo(index)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
