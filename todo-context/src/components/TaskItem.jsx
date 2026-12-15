function TaskItem({ task }) {
  return (
    <li className="task-item">
      <input type="checkbox" checked={task.completed} readOnly />
        <span>{task.text}</span>
    </li>
  );
}

export default TaskItem;