// src/components/TodoList.jsx
import { useState } from 'react';
import AddTodoForm from './AddTodoForm';
import TodoItem from './TodoItem';

function TodoList() {
  // state: [todos] (власник стану списку завдань)
  const [todos, setTodos] = useState([]);

  // Функція для додавання нового завдання
  const handleAddTodo = (taskText) => {
    const newTodo = {
      id: Date.now(), // Простий спосіб генерації унікального id
      text: taskText
    };
    setTodos(currentTodos => [...currentTodos, newTodo]);
  };

  // Функція для видалення завдання
  const handleDeleteTodo = (id) => {
    setTodos(currentTodos => currentTodos.filter(todo => todo.id !== id));
  };

  return (
    <div style={{ width: '400px', margin: '20px auto' }}>
      <AddTodoForm onAddTodo={handleAddTodo} />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          // props (down): передаємо дані та callback в дочірній компонент
          <TodoItem
            key={todo.id}
            task={todo}
            onDelete={handleDeleteTodo}
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;