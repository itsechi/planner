import { useEffect, useState } from "react";
import "./App.css";
import Lists from "./components/Lists";
import type { List } from "./types/lists";
import type { Task } from "./types/tasks";
import { fetchLists, saveLists } from "./api/api";

// TODO for now:
// Add a button that adds a new list and in that list you can add tasks
// Button => New List => Input for list name + Input for tasks => Display tasks in each list

function App() {
  const [listName, setListName] = useState("");
  const [lists, setLists] = useState<List[]>([]);
  const [loaded, setLoaded] = useState(false);

useEffect(() => {
  fetchLists()
    .then((data) => {
      setLists(data);
      setLoaded(true);
    })
    .catch(() => setLoaded(true));
}, []);

useEffect(() => {
  if (!loaded) return;
  saveLists(lists).catch(console.error);
}, [lists, loaded]);

  const handleAddList = (e: React.FormEvent) => {
    e.preventDefault();
    if (listName.trim() === "") return;
    setLists((prevLists) => [
      ...prevLists,
      { name: listName, tasks: [], timestamp: new Date().toISOString() },
    ]);
    setListName("");
  };

  const handleAddTask = (value: string, listId: string) => {
    const task: Task = {
      name: value,
      completed: false,
      timestamp: new Date().toISOString(),
    };
    setLists((prevLists) => {
      return prevLists.map((list) => {
        if (listId === list.timestamp) {
          return { ...list, tasks: [...list.tasks, task] };
        } else return list;
      });
    });

    console.log("Adding task:", value, "to list:", listId);
  };

  const handleDeleteTask = (listId: string, taskId: string) => {
    setLists((prevLists) => {
      return prevLists.map((list) => {
        if (list.timestamp === listId) {
          return {
            ...list,
            tasks: list.tasks.filter((task) => task.timestamp !== taskId),
          };
        } else return list;
      });
    });
  };

  const handleStatusChange = (listId: string, taskId: string) => {
    setLists((prevLists) => {
      return prevLists.map((list) => {
        if (listId === list.timestamp) {
          return {
            ...list,
            tasks: list.tasks.map((task) => {
              if (task.timestamp === taskId) {
                return { ...task, completed: !task.completed };
              } else return task;
            }),
          };
        } else return list;
      });
    });
  };

  return (
    <>
      <form onSubmit={handleAddList}>
        <input
          type="text"
          value={listName}
          onChange={(e) => setListName(e.target.value)}
        />
        <button>
          {lists.length > 0 ? "Add another list" : "Add your first list"}
        </button>
      </form>
     {loaded && <Lists
        lists={lists}
        onAddTask={handleAddTask}
        onStatusChange={handleStatusChange}
        onDeleteTask={handleDeleteTask}
      />}
    </>
  );
}

export default App;
