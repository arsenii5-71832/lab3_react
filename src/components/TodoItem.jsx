import { useState } from 'react';

function TodoItem({ task, onDelete }) {
  // state: isCompleted (локальний стан для кожного елемента)
  const [isCompleted, setIsCompleted] = useState(false);

  const handleToggleComplete = () => {
    setIsCompleted(!isCompleted);
  };

  const itemStyle = {
    textDecoration: isCompleted ? 'line-through' : 'none',
    color: isCompleted ? 'grey' : 'black',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    borderBottom: '1px solid #eee'
  };

  return (
    <li style={itemStyle}>
      <div>
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={handleToggleComplete}
        />
        <span style={{ marginLeft: '10px' }}>{task.text}</span>
      </div>
      {/* callback (up): onDelete викликає функцію з батьківського компонента */}
      <button onClick={() => onDelete(task.id)} style={{ background: 'red', color: 'white', border: 'none', cursor: 'pointer', padding: '5px 10px' }}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;