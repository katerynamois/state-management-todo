import TaskItem from './TaskItem';
import AddTaskForm from './AddTaskForm';
import { useContext } from 'react';
import { TasksContext } from '../context/TasksContext';

function TaskList({ title, category }) {
  const tasks = useContext(TasksContext);
  const categoryTasks = tasks[category] || [];
  return (
    <section className="task-list-container">
      <h2>{title}</h2>
      <AddTaskForm category={category} />
      <ul className="task-list">
        {categoryTasks.map((task) => (
          <TaskItem key={task.id} task={task} category={category} />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;