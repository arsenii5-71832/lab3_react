// src/components/AddTodoForm.jsx
import { useState } from 'react';

function AddTodoForm({ onAddTodo }) {
  const [newItem, setNewItem] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newItem.trim() === '') return; // Не додавати порожні завдання

    // callback (up): викликаємо функцію з батьківського компонента
    onAddTodo(newItem);
    setNewItem(''); // Очищуємо поле вводу
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', marginBottom: '20px' }}>
      <input
        type="text"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Add a new task"
        style={{ flex: 1, padding: '10px' }}
      />
      <button type="submit" style={{ padding: '10px', background: 'green', color: 'white', border: 'none' }}>
        Add
      </button>
    </form>
  );
}

export default AddTodoForm;