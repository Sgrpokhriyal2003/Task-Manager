import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function FilterBar() {
  const { setFilter } = useContext(TaskContext);

  return (
    <div style={{ margin: "15px 0" }}>
      <button onClick={() => setFilter("all")}>All</button>{" "}
      <button onClick={() => setFilter("completed")}>Completed</button>{" "}
      <button onClick={() => setFilter("pending")}>Pending</button>
    </div>
  );
}
