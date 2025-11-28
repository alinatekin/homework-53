import "./App.css";
import { useState } from "react";
import AddTaskForm from "./components/AddTaskForm/AddTaskForm.tsx";
import Task from "./components/Task/Task.tsx";

export interface TaskItem {
  id: number;
  text: string;
  done: boolean;
}

const App = () => {
  const initialTasks: TaskItem[] = [
    { id: 1, text: "Buy milk", done: false },
    { id: 2, text: "Walk with dog", done: false },
    { id: 3, text: "Do homework", done: false },
  ];

  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);

  const addTask = (text: string) => {
    const newTask: TaskItem = {
      id: Date.now(),
      text,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleDone = (id: number) => {
    setTasks((prev) =>
        prev.map((t) =>
            t.id === id ? { ...t, done: !t.done } : t
        )
    );
  };

  return (
      <div className="app">
        <AddTaskForm onAddTask={addTask} />

        {tasks.map((task) => (
            <Task
                key={task.id}
                id={task.id}
                text={task.text}
                done={task.done}
                deleteTask={deleteTask}
                toggleDone={toggleDone}
            />
        ))}
      </div>
  );
};

export default App;
