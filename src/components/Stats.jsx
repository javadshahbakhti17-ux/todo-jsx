import { useContext, useMemo } from "react";
import { TodoContext } from "../context/TodoContext";

export default function Stats() {

  const { todos, darkMode } = useContext(TodoContext);

  const stats = useMemo(() => {

    const total = todos.length;

    const completed = todos.filter(
      todo => todo.completed
    ).length;

    const pending = total - completed;

    return { total, completed, pending };

  }, [todos]);

  const boxClass = darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-black";

  return (
    <div className="p-4 flex gap-4 justify-between text-sm">

      <div className={`${boxClass} p-3 rounded shadow w-full text-center`}>
        Total: {stats.total}
      </div>

      <div className={`${boxClass} p-3 rounded shadow w-full text-center`}>
        Done: {stats.completed}
      </div>

      <div className={`${boxClass} p-3 rounded shadow w-full text-center`}>
        Pending: {stats.pending}
      </div>

    </div>
  );
}