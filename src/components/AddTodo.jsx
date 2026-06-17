import { useContext, useRef } from "react";
import { TodoContext } from "../context/TodoContext";

export default function AddTodo() {
  const { addTodo, darkMode } = useContext(TodoContext);

  const inputRef = useRef();

  function handleAdd() {
    const value = inputRef.current.value;

    if (!value.trim()) return;

    addTodo(value);

    inputRef.current.value = "";
    inputRef.current.focus();
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleAdd();
      }}
      className="flex gap-2 p-4"
    >
      <input
        ref={inputRef}
        className={`border p-2 rounded w-full ${
          darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-black border-gray-300"
        }`}
        placeholder="Add todo..."
      />

      <button type="submit" className="bg-blue-500 text-white px-4 rounded">
        Add
      </button>
    </form>
  );
}
