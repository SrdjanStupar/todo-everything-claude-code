import { useState, useEffect, FormEvent } from "react";
import { TodoItem, fetchTodos, createTodo, toggleTodo, deleteTodo } from "./api";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos()
      .then(setTodos)
      .catch(() => setError("Could not load todos. Is the API running?"))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    const title = input.trim();
    if (!title) return;
    try {
      const created = await createTodo(title);
      setTodos((prev) => [...prev, created]);
      setInput("");
    } catch {
      setError("Failed to add todo.");
    }
  }

  async function handleToggle(id: number) {
    try {
      const updated = await toggleTodo(id);
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch {
      setError("Failed to update todo.");
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError("Failed to delete todo.");
    }
  }

  const remaining = todos.filter((t) => !t.isCompleted).length;

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Todo List</h1>

        <form className="add-form" onSubmit={handleAdd}>
          <input
            className="add-input"
            type="text"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="add-btn" type="submit" disabled={!input.trim()}>
            Add
          </button>
        </form>

        {error && (
          <div className="error" onClick={() => setError(null)}>
            {error}
          </div>
        )}

        {loading ? (
          <p className="empty">Loading...</p>
        ) : todos.length === 0 ? (
          <p className="empty">No todos yet. Add one above!</p>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className={`todo-item${todo.isCompleted ? " done" : ""}`}>
                <button
                  className="check-btn"
                  onClick={() => handleToggle(todo.id)}
                  aria-label={todo.isCompleted ? "Mark incomplete" : "Mark complete"}
                >
                  {todo.isCompleted ? "✓" : ""}
                </button>
                <span className="todo-title">{todo.title}</span>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(todo.id)}
                  aria-label="Delete todo"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="footer">
            {remaining} item{remaining !== 1 ? "s" : ""} left
          </p>
        )}
      </div>
    </div>
  );
}
