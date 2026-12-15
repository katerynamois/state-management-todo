import React from "react";
import "./App.css";
import { initialTasks } from "./data/initialTasks";
import Layout from "./components/Layout";


function App() {
  const tasks = initialTasks;
  return (
    <Layout tasks={tasks} />
  );

}

export default App;
