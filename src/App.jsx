
import React, { useState } from 'react'
import './App.css'

function App() {
  let [name, setName] = useState("")
  let [todos, setTodos] = useState([])
  let [editId, setEditId] = useState(null)
  let [error, setError] = useState(false)

  // Vazifa qo'shish
  function addTodo(e) {
    e.preventDefault()

    if (name.trim() === "") {
      setError(true)
      return
    }

    setError(false)

    if (editId !== null) {
      setTodos(
        todos.map((item) => {
          if (item.id === editId) {
            return { ...item, text: name }
          }
          return item
        })
      )

      setEditId(null)
    } else {
      setTodos([...todos, {
        id: Date.now(),
        text: name
      }])
    }

    setName("")
  }

  // O'chirish
  function deleteTodo(id) {
    setTodos(todos.filter((item) => item.id !== id))
  }

  // Tahrirlash
  function editTodo(item) {
    setName(item.text)
    setEditId(item.id)
    setError(false)
  }

  return (
    <div className="container">

      <form onSubmit={addTodo}>
        <h2>Add Todo Form</h2>

        <div className="input_btn">
          <input
            type="text"
            value={name}
            placeholder="Enter a todo..."
            onChange={(e) => {
              setName(e.target.value)
              setError(false)
            }}
          />

          <button type="submit">
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>
      </form>

      {error && (
        <div className="error">
          ❗ Please enter a todo!
        </div>
      )}

      <div className="todo_list">
        <h2>Todo List</h2>

        {todos.map((item) => (
          <div className="todo" key={item.id}>
            <p>{item.text}</p>

            <div className="todo_buttons">
              <button
                className="edit"
                onClick={() => editTodo(item)}
              >
                Edit
              </button>

              <button
                className="delete"
                onClick={() => deleteTodo(item.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default App
