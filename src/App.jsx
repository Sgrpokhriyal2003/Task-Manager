import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" }}>
      <ThemeToggle />
      <h2>Advanced Task Manager</h2>
      <TaskForm />
      <FilterBar />
      <TaskList />
    </div>
  );
}
