import { createContext, useState, useEffect, useContext } from "react";
import { data } from "./data/tasksData";

export const TasksContext = createContext();

export const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  //cargar data por una vez
  useEffect(() => {
    setTasks(data);
  }, []);

  const addTask = (task) => {
    task = {
      id: tasks.length + 1,
      ...task,
    };

    setTasks([...tasks, task]);
  };

  const deleteTask = (task) => {
    setTasks(tasks.filter((e) => e.id !== task.id));
  };

  const values = {
    tasks,
    addTask,
    deleteTask,
  };

  return <TasksContext value={values}> {children} </TasksContext>;
};

export const useTasks = () =>{
  const context = useContext(TasksContext)

  if(!context) throw new Error("No estamos bajo el TasksProvider")

  return context
}
