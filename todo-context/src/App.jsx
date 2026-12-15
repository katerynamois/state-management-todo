import "./App.css";
import TasksProvider from "./context/TasksProvider";
import Layout from "./components/Layout";


function App() {
  return (
    <TasksProvider>
      <Layout />
    </TasksProvider>
  );

}

export default App;
