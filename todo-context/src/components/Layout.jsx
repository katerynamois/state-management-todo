import Main from './Main.jsx';

function Layout({ tasks }) {
    return (
        <div className="layout-container">
            <header className="header-container">
                <h1>ToDo - Context-version</h1>
            </header>
            <Main tasks={tasks} />
        </div>
    );
}

export default Layout;