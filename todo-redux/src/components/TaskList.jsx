import TaskItem from './TaskItem';
import AddTaskForm from './AddTaskForm';
import { useSelector } from 'react-redux';

function TaskList({ title, category }) {
  const categoryTasks =  useSelector((state) => state.tasks[category]);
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