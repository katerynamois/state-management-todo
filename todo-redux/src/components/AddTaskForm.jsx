import { useState } from "react";
import { useDispatch } from "react-redux";
import { added } from '../store/tasksSlice';

function AddTaskForm ({ category}) {
    const [text, setText] = useState('');
    const dispatch = useDispatch();


    function handleSubmit(e) {
        e.preventDefault();

        if (text.trim() === '') return;

        dispatch(
            added({
                category: category,
                id: Date.now(),
                text: text.trim(),
            })
        );
        setText('');
    }

    return (
        <form onSubmit={handleSubmit} className="add-task-form">
            <input 
                type="text" 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                placeholder={`Add a new task to ${category}`} 
            />
            <button type="submit">Add Task</button>
        </form>
    );
}

export default AddTaskForm;