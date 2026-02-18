import type { List } from "../types/lists";
import ListItem from "./ListItem";

interface ListItemProps {
  lists: List[];
  onAddTask: (value: string, listId: string) => void;
  onStatusChange: (listId: string, taskId: string) => void;
  onDeleteTask: (listId: string, taskId: string) => void;
}

const Lists = ({
  lists,
  onAddTask,
  onStatusChange,
  onDeleteTask,
}: ListItemProps) => {
  return (
    <>
      {lists.length > 0 &&
        lists.map((list) => (
          <ListItem
            list={list}
            onAddTask={onAddTask}
            onStatusChange={onStatusChange}
            onDeleteTask={onDeleteTask}
            key={list.id}
          />
        ))}
    </>
  );
};

export default Lists;
