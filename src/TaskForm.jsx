import React from "react";
import { useState } from "react";
import { useTasks } from "./TaskContext";

export const TaskForm = () => {
  const { addTask } = useTasks();

  const [task, setTask] = useState({
    title: "",
    description: "",
  });

  const createTask = (e) => {
    e.preventDefault();

    //Agregar task a la lista
    addTask(task);

    //Reiniciar valores
    setTask({
      title: "",
      description: "",
    });

    alert("Tarea creada");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTask({
      ...task,
      [name]: value,
    });
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
      <form onSubmit={createTask} className="flex flex-col gap-4 items-center">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">
          {" "}
          Crea tu nueva tarea
        </h2>
        <input
          className="w-full px-4 py-2 rounded-md border border-gray-200 focus:ring-2 focus:ring-amber-600 focus:outline-none transition-all duration-500"
          name="title"
          placeholder="Titulo de la tarea"
          onChange={handleChange}
          value={task.title}
        ></input>
        <textarea
          className="w-full px-4 py-2 min-h-20 rounded-md border border-gray-200 focus:ring-2 focus:ring-amber-600 focus:outline-none transition-all resize-none duration-500"
          name="description"
          placeholder="Descripcion de la tarea"
          onChange={handleChange}
          value={task.description}
        ></textarea>
        <button className="px-4 py-2 border border-green-400 rounded-md bg-green-400 hover:bg-green-600 hover:border-green-600 text-white font-bold shadow-lg active:scale-95 transition-colors duration-400">
          {" "}
          Crear Tarea{" "}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
