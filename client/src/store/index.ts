import { configureStore } from "@reduxjs/toolkit";
import { listsReducer } from "./lists/listsSlice";

const rootReducer = {
  lists: listsReducer,
};

const store = configureStore({
  reducer: rootReducer,
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
