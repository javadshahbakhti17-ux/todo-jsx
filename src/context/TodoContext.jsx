import { createContext, useState, useEffect, useCallback } from "react";

export const TodoContext = createContext();

export default function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // save localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
      localStorage.setItem("darkMode",JSON.stringify(darkMode));
   }, [darkMode]);

  // add todo
  const addTodo = useCallback((value) => {
    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: value,
        completed: false,
      },
    ]);
  }, []);

  // todo delete
  const deleteTodo = useCallback((id) => {
    setTodos((prev)=>prev.filter((todo) => todo.id !== id));
  }, []);

  // toggle background color
  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }, []);

  // dark mode
  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  // edit todo
  const startEdit = useCallback((todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  }, []);

  const saveEdit = useCallback(() => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === editId ? { ...todo, text: editText } : todo,
      ),
    );
    setEditId(null);
    setEditText("");
  }, [editId, editText]);

  return (
    <TodoContext.Provider
      value={{
        todos,
        search,
        setSearch,
        addTodo,
        deleteTodo,
        toggleTodo,
        darkMode,
        toggleDarkMode,
        editId,
        editText,
        setEditText,
        startEdit,
        saveEdit,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
