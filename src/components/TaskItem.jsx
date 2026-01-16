import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <div className="task">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />
      <span className={task.completed ? "done" : ""}>
        {task.text}
      </span>
      <button onClick={() => deleteTask(task.id)}>❌</button>
    </div>
  );
};

export default React.memo(TaskItem);
