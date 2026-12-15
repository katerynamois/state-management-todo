import TaskItem from './TaskItem';
import { TasksContext } from '../context/TasksContext';
import { useContext } from 'react';

function TaskList({ title, category }) {
  const tasks = useContext(TasksContext);

  const categoryTasks = tasks[category] || [];

  return (
    <section className="task-list-container">
      <h2>{title}</h2>
      <ul className="task-list">
        {categoryTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;