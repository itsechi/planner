import type { RootState } from "..";

export const selectLists = (state: RootState) => state.lists.lists;
export const selectListsLoading = (state: RootState) => state.lists.loading;
