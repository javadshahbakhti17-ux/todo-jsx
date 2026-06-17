import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function SearchBox() {
  const { search, setSearch, darkMode } = useContext(TodoContext);

  return (
    <div className="p-4">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search todos..."
        className={`border p-2 rounded w-full ${
          darkMode ? "bg-gray-800 text-white border-gray-700" : ""
        }`}
      />
    </div>
  );
}
