import type { Task } from "./tasks";

export type List = {
  name: string;
  tasks: Task[];
  timestamp: string;
  id: string;
};
