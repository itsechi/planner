import type { List } from "../types/lists";

const BASE_URL = import.meta.env.VITE_API_URL;

export async function fetchLists(): Promise<List[]> {
  const res = await fetch(`${BASE_URL}/lists`);

  if (!res.ok) {
    throw new Error("Failed to fetch lists");
  }
  return res.json();
}

export async function saveLists(lists: List[]) {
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
