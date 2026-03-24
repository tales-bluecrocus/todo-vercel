'use client'

import { useState } from 'react'

export default function Home() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  function addTodo(e) {
    e.preventDefault()
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input.trim(), done: false }])
    setInput('')
  }

  function toggleTodo(id) {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function removeTodo(id) {
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo List</h1>
      <form onSubmit={addTodo} style={styles.form}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Nova tarefa..."
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>Adicionar</button>
      </form>
      <ul style={styles.list}>
        {todos.map(todo => (
          <li key={todo.id} style={styles.item}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                ...styles.text,
                textDecoration: todo.done ? 'line-through' : 'none',
                opacity: todo.done ? 0.5 : 1,
                cursor: 'pointer',
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => removeTodo(todo.id)} style={styles.removeBtn}>✕</button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && <p style={styles.empty}>Nenhuma tarefa ainda.</p>}
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 480,
    margin: '60px auto',
    padding: 24,
    fontFamily: 'system-ui, sans-serif',
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 24,
  },
  form: {
    display: 'flex',
    gap: 8,
    marginBottom: 24,
  },
  input: {
    flex: 1,
    padding: '10px 14px',
    fontSize: 16,
    border: '1px solid #ccc',
    borderRadius: 8,
    outline: 'none',
  },
  addBtn: {
    padding: '10px 20px',
    fontSize: 16,
    background: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #eee',
  },
  text: {
    fontSize: 16,
    flex: 1,
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    fontSize: 16,
    color: '#999',
    cursor: 'pointer',
    padding: '4px 8px',
  },
  empty: {
    color: '#999',
    textAlign: 'center',
    marginTop: 32,
  },
}
