import { useEffect, useState } from "react";
import "./App.css";
import Lists from "./components/Lists";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { selectLists, fetchLists } from "./store/lists";
import {
  addTask,
  createList,
  deleteTask,
  toggleTaskStatus,
} from "./store/lists/listsSlice";

function App() {
  const [listName, setListName] = useState("");
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.lists.loading);
  const lists = useAppSelector(selectLists);

  // TO DO:
  // 1. Change Redux to Zustand
  // 2. Button -> Add list and name it -> Add tasks under the list
  // 3. Delete lists and tasks
  // 4. Toggle task status
  // 5. Simple design with Tailwind 
  

  useEffect(() => {
    dispatch(fetchLists());
  }, [dispatch]);

  const handleAddList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!listName.trim()) return;
    const newList = {
      name: listName,
      tasks: [],
      timestamp: new Date().toISOString(),
      id: crypto.randomUUID(),
    };
    dispatch(createList(newList));
    setListName("");
  };

  const handleAddTask = (value: string, listId: string) => {
    if (!value.trim()) return;
    const newTask = {
      name: value,
      completed: false,
      timestamp: new Date().toISOString(),
      id: crypto.randomUUID(),
    };
    dispatch(
      addTask({
        listId,
        task: newTask,
      }),
    );
  };

  const handleDeleteTask = (listId: string, taskId: string) => {
    dispatch(
      deleteTask({
        listId,
        taskId,
      }),
    );
  };

  const handleStatusChange = (listId: string, taskId: string) => {
    dispatch(
      toggleTaskStatus({
        listId,
        taskId,
      }),
    );
  };

  return (
    <>
      <form onSubmit={handleAddList}>
        <input
          type="text"
          value={listName}
          onChange={(e) => setListName(e.target.value)}
        />
        <button type="submit">
          {lists.length ? "Add another list" : "Add your first list"}
        </button>
      </form>

      {!loading && (
        <Lists
          lists={lists}
          onAddTask={handleAddTask}
          onStatusChange={handleStatusChange}
          onDeleteTask={handleDeleteTask}
        />
      )}
    </>
  );
}

export default App;
