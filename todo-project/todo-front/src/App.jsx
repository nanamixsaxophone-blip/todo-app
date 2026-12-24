import { useState, useEffect, useCallback } from "react";

const API_URL = "http://localhost:8080/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  //一覧を取得
  const fetchTodos = useCallback(async () => {
    const res = await fetch(API_URL);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    setTodos(data);
  }, []);

  //初回読み込み
  useEffect(() => {
    const loadTodos = async () => {
      try{
        await fetchTodos();
      } catch (err){
        console.error("タスク一覧の取得に失敗しました。:", err);
        setError("タスク一覧を取得できませんでした。バックエンドの起動状態を確認してください。");
      }
    };
    loadTodos();
  },[fetchTodos]);

  //追加
  const addTodo = async (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle || isAdding) return;

    setError("");
    setIsAdding(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: trimmedTitle, completed: false }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const newTodo = await res.json();
      setTodos((currentTodos) => [...currentTodos, newTodo]);
      setTitle("");
    } catch (err) {
      console.error("タスクの追加に失敗しました:", err);
      setError("タスクを追加できませんでした。バックエンドの起動状態を確認してください。");
    } finally {
      setIsAdding(false);
    }
  };

  //削除
  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: `DELETE` });
    fetchTodos();
  };

  return (
    <div style={{ padding: "30px", maxWidth: "400px", margin: "0 auto" }}>
      <h1> my ToDo </h1>
      <form
        onSubmit={addTodo}
        style={{ display: "flex", gap: "8px", marginBottom: "20px" }}
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="タスクを入力..."
          style={{ flex: 1, padding: "8px" }}
        />
        <button
          type="submit"
          disabled={isAdding || !title.trim()}
          style={{ padding: "8px 16px" }}
        >
          {isAdding ? "追加中..." : "追加"}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "8px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <span>{todo.title}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ color: "red" }}
            >
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
