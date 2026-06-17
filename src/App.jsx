import { useContext } from "react";
import { TodoContext } from "./context/TodoContext";

import AddTodo from "./components/AddTodo";
import SearchBox from "./components/SearchBox";
import TodoList from "./components/TodoList";
import Stats from "./components/Stats";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {

  const { darkMode } = useContext(TodoContext);

  return (
    <div className={
      darkMode
      ? "min-h-screen bg-gray-900 text-gray-100"
      : "min-h-screen bg-gray-100 text-black"
    }>

      <div className="max-w-xl mx-auto">

        <DarkModeToggle />

        <AddTodo />

        <SearchBox />

        <Stats />

        <TodoList />

      </div>

    </div>
  );
}

export default App;