import type { List } from "../types/lists";

const TaskList = ({
  onStatusChange,
  list,
  onDeleteTask
}: {
  onStatusChange: (listId: string, taskId: string) => void;
  list: List;
  onDeleteTask: (listId: string, taskId: string) => void;
}) => {
  return (
    <ul>
      {list.tasks.length > 0 &&
        list.tasks.map((task) => (
          <li key={task.timestamp}>
            {task.name}
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onStatusChange(list.timestamp, task.timestamp)}
            />
            <button onClick={() => onDeleteTask(list.timestamp, task.timestamp)}>X</button>
          </li>
        ))}
    </ul>
  );
};

export default TaskList;
