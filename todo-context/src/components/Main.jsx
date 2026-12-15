
import TaskList from './TaskList';

function Main({ tasks }) {
    return (
        <main className="main-container">
            <TaskList title="Job Tasks" tasks={tasks.job} />
            <TaskList title="Personal Tasks" tasks={tasks.personal} />
            <TaskList title="Home Tasks" tasks={tasks.home} />
        </main>
    );
}

export default Main;