import { create } from "zustand";
import { FilterType } from "../api";

interface TodoState {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

export const useTodoStore = create<TodoState>((set) => ({
  filter: "all",
  setFilter: (newFilter) => set({ filter: newFilter }),
}));
