import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { List } from "../../types/lists";
import {
  addTaskAPI,
  createListAPI,
  deleteTaskAPI,
  fetchListsAPI,
  toggleTaskAPI,
} from "../../api/api";
import type { Task } from "../../types/tasks";

type ListsState = {
  lists: List[];
  loading: boolean;
  error: string | null;
};

const initialState: ListsState = {
  lists: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchLists = createAsyncThunk<List[]>(
  "lists/fetchLists",
  async () => await fetchListsAPI(),
);

export const createList = createAsyncThunk<AddListPayload, AddListPayload>(
  "lists/createList",
  async (list) => {
    await createListAPI(list);
    return list;
  },
);

export const addTask = createAsyncThunk<AddTaskPayload, AddTaskPayload>(
  "lists/addTask",
  async (payload) => {
    await addTaskAPI(payload.listId, payload.task);
    return payload;
  },
);

export const toggleTaskStatus = createAsyncThunk<
  ToggleTaskStatusPayload,
  ToggleTaskStatusPayload
>("lists/toggleTaskStatus", async (payload) => {
  await toggleTaskAPI(payload.listId, payload.taskId);
  return payload;
});

export const deleteTask = createAsyncThunk<
  DeleteTaskPayload,
  DeleteTaskPayload
>("lists/deleteTask", async (payload) => {
  await deleteTaskAPI(payload.listId, payload.taskId);
  return payload;
});

type AddListPayload = List;
type AddTaskPayload = { task: Task; listId: string };
type ToggleTaskStatusPayload = { listId: string; taskId: string };
type DeleteTaskPayload = { listId: string; taskId: string };

const slice = createSlice({
  name: "lists",
  initialState,
  reducers: {
    addList(state, action: PayloadAction<AddListPayload>) {
      state.lists.push(action.payload);
    },
    addTask(state, action: PayloadAction<AddTaskPayload>) {
      const list = state.lists.find((l) => l.id === action.payload.listId);
      if (list) list.tasks.push(action.payload.task);
    },
    toggleTaskStatus(state, action: PayloadAction<ToggleTaskStatusPayload>) {
      const list = state.lists.find((l) => l.id === action.payload.listId);
      if (!list) return;
      const task = list.tasks.find((t) => t.id === action.payload.taskId);
      if (task) task.completed = !task.completed;
    },
    deleteTask(state, action: PayloadAction<DeleteTaskPayload>) {
      const list = state.lists.find((l) => l.id === action.payload.listId);
      if (list)
        list.tasks = list.tasks.filter((t) => t.id !== action.payload.taskId);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLists.fulfilled, (state, action) => {
        state.lists = action.payload;
        state.loading = false;
      })
      .addCase(fetchLists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to fetch lists";
      })
      .addCase(createList.fulfilled, (state, action) => {
        state.lists.push(action.payload);
      })
      .addCase(addTask.fulfilled, (state, action) => {
        const list = state.lists.find((l) => l.id === action.payload.listId);

        if (list) {
          list.tasks.push(action.payload.task);
        }
      })
      .addCase(toggleTaskStatus.fulfilled, (state, action) => {
        const list = state.lists.find((l) => l.id === action.payload.listId);
        if (!list) return;

        const task = list.tasks.find((t) => t.id === action.payload.taskId);

        if (task) {
          task.completed = !task.completed;
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        const list = state.lists.find((l) => l.id === action.payload.listId);
        if (!list) return;

        list.tasks = list.tasks.filter((t) => t.id !== action.payload.taskId);
      });
  },
});

export const listsReducer = slice.reducer;
