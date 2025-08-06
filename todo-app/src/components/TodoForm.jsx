import { useContext, useState } from "react";
import todoContext from "../store/Context";
export default function TodoForm() {
  const { addTodo } = useContext(todoContext);
  const [task, setTask] = useState("");
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    addTodo(task);
    setTask("");
  };
  return (
    <div className="container mx-auto flex items-center justify-center">
      <form
        onSubmit={handleAddTask}
        className=" flex justify-between border rounded"
      >
        <input
          type="text"
          placeholder="Task"
          className="text-center outline-none"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="bg-blue-600 p-2 rounded ">Add Task</button>
      </form>
    </div>
  );
}
