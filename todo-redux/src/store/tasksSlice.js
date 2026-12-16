import { createSlice } from "@reduxjs/toolkit";
import { initialTasks } from "../data/initialTasks";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: initialTasks,
  reducers: {
    added(state, action) {
      const { category, id, text } = action.payload;
      state[category].push({
        id,
        text,
        completed: false,
      });
    },
    changed(state, action) {
      const { category, task } = action.payload;
      const index = state[category].findIndex(
        (existingTask) => existingTask.id === task.id,
      );
      state[category][index] = task;
    },
    deleted(state, action) {
      const { category, id } = action.payload;
      state[category] = state[category].filter((task) => task.id !== id);
    },
  },
});

export const { added, changed, deleted } = tasksSlice.actions;
export default tasksSlice.reducer;
