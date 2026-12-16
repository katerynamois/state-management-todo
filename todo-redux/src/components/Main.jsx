
import TaskList from './TaskList';

function Main() {
    return (
        <main className="main-container">
            <TaskList title="Job Tasks" category="job" />
            <TaskList title="Personal Tasks" category="personal" />
            <TaskList title="Home Tasks" category="home" />
        </main>
    );
}

export default Main;