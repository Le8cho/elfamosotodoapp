import React, { useContext } from "react";
import TaskComponent from "./TaskComponent";
import { TasksContext } from "./TaskContext";

export function TaskGroup() {
  const { tasks } = useContext(TasksContext);

  if (tasks.length === 0) {
    return (
      <div className={"text-center border-2 border-gray-300 border-dashed rounded-xl p-12 bg-white"}>
        <h1 className={"text-xl font-medium text-gray-500"}>Sin tareas</h1>
        <p className={"text-sm text-gray-400"}>¿Que esperas para agregar una nueva tarea?</p>
      </div>
    );
  } else {
    return (
      <div className="grid gap-4">
        {tasks.map((task) => {
          return <TaskComponent key={task.id} task={task} />;
        })}
      </div>
    );
  }
}

export default TaskGroup;
