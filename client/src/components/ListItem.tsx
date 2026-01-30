import type { List } from "../types/lists";
import Input from "./Input";
import TaskList from "./TaskList";

interface ListItemProps {
  list: List;
  onAddTask: (value: string, listId: string) => void;
  onStatusChange: (listId: string, taskId: string) => void;
  onDeleteTask: (listId: string, taskId: string) => void;
}

const ListItem = ({ list, onAddTask, onStatusChange, onDeleteTask }: ListItemProps) => {

  return (
    <div key={list.timestamp}>
      <p>{list.name}</p>
      <Input addTask={onAddTask} list={list}/>
      <TaskList onStatusChange={onStatusChange} onDeleteTask={onDeleteTask} list={list} />
    </div>
  );
};

export default ListItem;
