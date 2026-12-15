import TaskItem from './TaskItem';

function TaskList({ title, tasks }) {
  return (
    <section className="task-list-container">
      <h2>{title}</h2>
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;