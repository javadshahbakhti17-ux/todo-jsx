import { useContext, useMemo } from "react";

import { TodoContext } from "../context/TodoContext";

export default function TodoList() {
  const {
    todos,
    search,
    deleteTodo,
    toggleTodo,

    editId,
    editText,
    setEditText,

    startEdit,
    saveEdit,

    darkMode,
  } = useContext(TodoContext);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) =>
      todo.text.toLowerCase().includes(search.toLowerCase()),
    );
  }, [todos, search]);

  return (
    <div className="p-4 space-y-3">
      {filteredTodos.length === 0 ? (
        <p>No todos found</p>
      ) : (
        filteredTodos.map((todo) => (
          <div
            key={todo.id}
            className={`flex items-center justify-between p-3 rounded shadow

                ${darkMode ? "bg-gray-800" : "bg-white"}
            `}
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />

              {editId === todo.id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className={`border p-1 rounded ${
                    darkMode ? "bg-gray-700 text-white border-gray-600" : ""
                  }`}
                />
              ) : (
                <span
                  className={todo.completed ? "line-through text-gray-400" : ""}
                >
                  {todo.text}
                </span>
              )}
            </div>

            <div className="flex gap-2">
              {editId === todo.id ? (
                <button
                  onClick={saveEdit}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => startEdit(todo)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
