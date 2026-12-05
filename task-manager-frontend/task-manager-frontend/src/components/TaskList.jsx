import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, actions }) {
  const { pendingIds } = useTasks();

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          busy={pendingIds.includes(task.id)}
          loadingEdit={actions.loadingEditId === task.id}
          onEdit={actions.openEdit}
          onDelete={actions.requestDelete}
          onToggle={actions.toggle}
        />
      ))}
    </div>
  );
}
