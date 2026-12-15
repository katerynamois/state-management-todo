import { useReducer } from "react";
import "./App.css";
import { initialTasks } from "./data/initialTasks";
import { tasksReducer } from "./reducers/tasksReducer";
import Layout from "./components/Layout";


function App() {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);
  return (
    <Layout tasks={tasks} />
  );

}

export default App;
