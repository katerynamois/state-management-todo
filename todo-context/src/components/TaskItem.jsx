import { TasksDispatchContext } from '../context/TasksContext';
import { useContext } from 'react';

function TaskItem({ task, category }) {
  const dispatch = useContext(TasksDispatchContext);

  function handleToggle() {
    dispatch({
        type: 'changed',
        category: category,
        task: { ...task, completed: !task.completed},
    });
  }
  function handleDelete() {
    dispatch({
        type: 'deleted',
        category: category,
        id: task.id,
    });
  }

  return (
    <li className={task.completed ? 'task-item is-done' : 'task-item'}>
        <input type="checkbox" checked={task.completed} onChange={handleToggle}  />
        <span>{task.text}</span>
        <button onClick={handleDelete}>Delete</button>
    </li>
  )
}

export default TaskItem;