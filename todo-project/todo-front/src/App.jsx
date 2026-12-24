import { useState, useEffect, useCallback } from "react";
import "./App.css";

const API_URL = "http://localhost:8080/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const[searchQuery, setSearchQuery] = useState("");
  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);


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
      console.error("タスクの追加に失敗しました。:", err);
      setError("タスクを追加できませんでした。バックエンドの起動状態を確認してください。");
    } finally {
      setIsAdding(false);
    }
  };

  //完了時の切り替え
  const toggleTodo = async (id) => {
    setError("");
    try{
      const res = await fetch(`${API_URL}/${id}`, {method: "PUT"});
        if (!res.ok){
        throw new Error(`HTTP ${res.status}`);
          }
      const updatedTodo = await res.json()
        setTodos((currentTodos) =>
        currentTodos.map((todo) => (todo.id === id ? updatedTodo : todo))
          );
    } catch (err){
      console.error("タスクの更新に失敗しました。", err);
    setError("タスクの更新ができませんでした。");
    }
  };

   //削除
  const deleteTodo = async (id) => {
    setError("");
  try{
    const res = await fetch(`${API_URL}/${id}`, { method: `DELETE` });
    if (!res.ok){
      throw new Error (`HTTP ${res.status}`);
    }
    await fetchTodos();
  } catch (err){
    console.error("タスクの削除に失敗しました。", err);
    setError("タスクの削除ができませんでした。");
  }
};


  return (
    <div className="todo-app">
      <h1>my ToDo</h1>
      
      <div className="toolbar">
        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="タスクを入力..."
            className="todo-input"
          />
          <button
            type="submit"
            disabled={isAdding || !title.trim()}
            className="todo-add-btn"
          >
            {isAdding ? "追加中..." : "追加"}
          </button>
        </form>

        <div className={`search-area ${isSearchOpen ? "is-open" : ""}`}>
          {isSearchOpen && (
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="検索..."
              className="search-input"
              autoFocus
            />
          )}
          <button
            type="button"
            className="search-toggle-btn"
            aria-label="タスクを検索"
            onClick={() => {
              setIsSearchOpen((prev) => {
                if (prev) setSearchQuery("");
                return !prev;
              });
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="todo-error">
          {error}
        </p>
      )}
    
      <ul className="todo-list">
        {filteredTodos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <label className="todo-label">
              <input
                type="checkbox"
                className="todo-checkbox"
                checked={Boolean(todo.completed)}
                onChange={() => toggleTodo(todo.id)}
              />
              <span
                className={`todo-title ${todo.completed ? "is-completed" : ""}`}
              >
                {todo.title}
              </span>
            </label>
            <button
              type="button"
              onClick={() => deleteTodo(todo.id)}
              className="todo-delete-btn"
            >削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;