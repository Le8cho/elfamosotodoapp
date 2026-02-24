import React from "react";
import { useTasks } from "./TaskContext";

export function TaskComponent({ task }) {
  const { deleteTask } = useTasks();

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg border border-gray-200 flex flex-col items-start gap-4 group transition-all duration-600 w-full overflow-hidden">
      <div className="w-full">
        <h1 className="text-xl font-bold text-gray-600 capitalize wrap-break-word">{task.title}</h1>
        <p className="text-gray-400 capitalize wrap-break-word leading-relaxed">{task.description}</p>
      </div>
      <button className="opacity-0 group-hover:opacity-100 transition-all duration-400 border border-red-600 text-red-600 rounded-xl p-2 hover:bg-red-600 hover:text-white font-semibold text-sm"
        onClick={() => {
          deleteTask(task);
        }}
      >
        Borrar Tarea
      </button>
    </div>
  );
}

export default TaskComponent;
