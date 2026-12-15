import { useReducer } from "react";
import { TasksContext, TasksDispatchContext } from "./TasksContext";
import { initialTasks } from "../data/initialTasks";
import { tasksReducer } from "../reducers/tasksReducer";


function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}


export default TasksProvider;