import { useState } from "react";

export interface Todo {
  id: string;
  title: string;
  isCompleted: boolean;
}

function App() {
  const [currentValue, setCurrentValue] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  function handleRemove(id: string) {
    const result = todos.filter((e) => e.id !== id);
    setTodos(result);
  }

  function handleToggle(id: string) {
    const completedTodo = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
    );

    setTodos(completedTodo);
  }

  function handleAddButton() {
    if (currentValue.trim() === "") return;

    const newTodo = {
      id: `${Date.now()}`,
      title: currentValue,
      isCompleted: false,
    };

    setTodos([...todos, newTodo]);
    setCurrentValue("");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        }}
      >
        <h1
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "25px",
          }}
        >
          Todo App
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "25px",
          }}
        >
          <input
            type="text"
            value={currentValue}
            onChange={(e) => setCurrentValue(e.target.value)}
            placeholder="Enter your todo here"
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              fontSize: "16px",
              background: "#334155",
              color: "white",
            }}
          />

          <button
            onClick={handleAddButton}
            style={{
              padding: "14px 20px",
              borderRadius: "10px",
              border: "none",
              background: "#3b82f6",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Add
          </button>
        </div>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
          }}
        >
          {todos.map((e) => (
            <li
              key={e.id}
              style={{
                background: "#334155",
                color: "white",
                padding: "15px",
                borderRadius: "12px",
                marginBottom: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <input
                  type="checkbox"
                  checked={e.isCompleted}
                  onChange={() => handleToggle(e.id)}
                  style={{
                    width: "18px",
                    height: "18px",
                    cursor: "pointer",
                  }}
                />

                <span
                  style={{
                    textDecoration: e.isCompleted ? "line-through" : "none",
                    opacity: e.isCompleted ? 0.5 : 1,
                    transition: "0.2s",
                    fontSize: "17px",
                  }}
                >
                  {e.title}
                </span>
              </div>

              <button
                onClick={() => handleRemove(e.id)}
                style={{
                  background: "#ef4444",
                  border: "none",
                  color: "white",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
