import { create } from "zustand";
import type { IInitialState } from "../types/type";
import { fetchUsers } from "./apiFunctions/api.functions";

const store = create<IInitialState>((set) => ({
  isLoading: false,
  users:[],
  getData: async (query: string) => {
    set(() => ({ isLoading: true }));
    try {
      const resData = await fetchUsers(query);
      set(() => ({
        users: resData,
        isLoading: false,
      }));
    } catch (error) {
      set(() => ({ isLoading: false }));
    }
  },
  setValues: (values) => {
    set(() => ({users: values}))
  }
}));

export default store;
