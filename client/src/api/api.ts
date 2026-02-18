import type { List } from "../types/lists";
import type { Task } from "../types/tasks";

const BASE_URL = import.meta.env.VITE_API_URL;

export async function fetchListsAPI(): Promise<List[]> {
  const res = await fetch(`${BASE_URL}/lists`);

  if (!res.ok) {
    throw new Error("Failed to fetch lists");
  }
  return res.json();
}

export async function saveListsAPI(lists: List[]) {
  const res = await fetch(`${BASE_URL}/lists`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(lists),
  });

  if (!res.ok) {
    throw new Error("Failed to save lists");
  }
}

export async function createListAPI(list: List) {
  const res = await fetch(`${BASE_URL}/lists`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(list),
  });

  if (!res.ok) {
    throw new Error("Failed to create list");
  }
}

export async function addTaskAPI(listId: string, task: Task) {
  const res = await fetch(`${BASE_URL}/lists/${listId}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });

  if (!res.ok) {
    throw new Error("Failed to add task");
  }
}

export async function toggleTaskAPI(listId: string, taskId: string) {
  const res = await fetch(`${BASE_URL}/lists/${listId}/tasks/${taskId}`, {
    method: "PATCH",
  });

  if (!res.ok) throw new Error("Failed to toggle task");
}

export async function deleteTaskAPI(listId: string, taskId: string) {
  const res = await fetch(`${BASE_URL}/lists/${listId}/tasks/${taskId}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete task");
}
