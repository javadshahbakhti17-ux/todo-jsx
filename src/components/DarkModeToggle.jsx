import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function DarkModeToggle() {

  const { darkMode, toggleDarkMode } = useContext(TodoContext);

  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 m-4 bg-gray-800 text-white rounded"
    >
      {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
    </button>
  );
}