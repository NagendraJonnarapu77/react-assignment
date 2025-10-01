import React, { useState } from "react";
import "./TodoList.css"; // 

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const addTodo = () => {
    if (inputValue.trim() === "") return;

    if (isEditing) {
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = inputValue;
      setTodos(updatedTodos);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setTodos([...todos, inputValue]);
    }
    setInputValue("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const editTodo = (index) => {
    setInputValue(todos[index]);
    setIsEditing(true);
    setEditIndex(index);
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">Todo List</h2>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="todo-input"
        />
        <button onClick={addTodo} className="add-btn">
          {isEditing ? "Update" : "Add"}
        </button>
      </div>

      {todos.length === 0 ? (
        <p className="empty-text">No tasks yet. Add one above!</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo, index) => (
            <li key={index} className="todo-item">
              <span>{todo}</span>
              <div>
                <button onClick={() => editTodo(index)} className="edit-btn">
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(index)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Todo;
