import "./App.css";
import TaskGroup from "./TaskGroup";
import TaskForm from "./TaskForm";
import { TasksProvider } from "./TaskContext";

function App() {
  return (
    <TasksProvider>
      <main className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
        <div className="w-full max-w-2xl space-y-8">
          <header>
            <h1 className="font-extrabold text-gray-900 text-3xl">Mis tareas</h1>
            <p className="text-gray-500"> Inicia tu dia sin estrés</p>
          </header>
          <TaskForm />
          <TaskGroup />
        </div>
      </main>
    </TasksProvider>
  );
}

export default App;
