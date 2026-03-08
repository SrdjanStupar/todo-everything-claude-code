const BASE = "http://localhost:5000/api/todos";

export interface TodoItem {
  id: number;
  title: string;
  isCompleted: boolean;
  createdAt: string;
}

export async function fetchTodos(): Promise<TodoItem[]> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
}

export async function createTodo(title: string): Promise<TodoItem> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, isCompleted: false }),
  });
  if (!res.ok) throw new Error("Failed to create todo");
  return res.json();
}

export async function toggleTodo(id: number): Promise<TodoItem> {
  const res = await fetch(`${BASE}/${id}`, { method: "PATCH" });
  if (!res.ok) throw new Error("Failed to toggle todo");
  return res.json();
}

export async function deleteTodo(id: number): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete todo");
}
