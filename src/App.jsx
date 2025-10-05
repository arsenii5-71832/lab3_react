import TodoList from './components/TodoList';
import './App.css'; // Можна видалити вміст цього файлу, якщо не потрібні стилі

function App() {
  return (
    <div className="App">
      <header>
        <h1>To-Do List</h1>
        <p>A simple React app with component composition</p>
      </header>
      <main>
        {/* App є коренем композиції, він лише рендерить інші компоненти */}
        <TodoList />
      </main>
    </div>
  );
}

export default App;