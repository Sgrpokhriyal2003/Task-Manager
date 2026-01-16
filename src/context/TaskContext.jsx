import { createContext, useCallback, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("all");

  const addTask = useCallback((text) => {
    if (!text.trim()) return;
    setTasks(prev => [
      ...prev,
      { id: Date.now(), text, completed: false }
    ]);
  }, [setTasks]);

  const toggleTask = useCallback((id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }, [setTasks]);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, [setTasks]);

  // ✅ DND reorder function
  const reorderTasks = useCallback((newTasks) => {
    setTasks(newTasks);
  }, [setTasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        reorderTasks,
        filter,
        setFilter
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

