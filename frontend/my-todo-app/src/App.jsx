import { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  // 1. Fetch todos when the page loads
  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  // 2. Send a new todo to Flask
  const addTodo = (e) => {
    e.preventDefault();
    if (!task) return;
    fetch('http://127.0.0.1:5000/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task })
    })
    .then(res => res.json())
    .then(newTodo => {
      setTodos([...todos, newTodo]); // Update UI without reloading
      setTask(''); // Clear input
    });
  };
  return (
    <div style={{ padding: '20px' }}>
      <h1>Todo List</h1>
      <form onSubmit={addTodo}>
        <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="New task..." />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map(todo => <li key={todo.id}>{todo.task}</li>)}
      </ul>
    </div>
  );
}

export default App;