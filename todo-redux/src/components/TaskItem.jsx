import { useDispatch } from 'react-redux';
import { changed, deleted} from '../store/tasksSlice';


function TaskItem({ task, category }) {
  const dispatch = useDispatch();

  function handleToggle() {
    dispatch(
        changed({
          category: category,
          task: {
            ...task,
            completed: !task.completed
          },
        })
    );
  }
  function handleDelete() {
    dispatch(
      deleted({
        category: category,
        id: task.id,
      })
    );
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