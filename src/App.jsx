import { useState } from 'react'
import './App.css'
import Form from './Form'
import Item from './Item'

function App() {
  const [items, setItems] = useState(['Elemento de ejemplo'])
  const [inputValue, setInputValue] = useState('')
  const [editingIndex, setEditingIndex] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()

    const value = inputValue.trim()
    if (!value) {
      alert('Por favor ingresa un elemento válido.')
      return
    }

    if (editingIndex !== null) {
      setItems((currentItems) =>
        currentItems.map((item, index) =>
          index === editingIndex ? value : item,
        ),
      )
      setEditingIndex(null)
    } else {
      setItems((currentItems) => [...currentItems, value])
    }

    setInputValue('')
  }

  const handleEdit = (index) => {
    setEditingIndex(index)
    setInputValue(items[index])
  }

  const handleDelete = (index) => {
    const shouldDelete = window.confirm('¿Estás seguro de eliminar este elemento?')

    if (!shouldDelete) return

    setItems((currentItems) => currentItems.filter((_, itemIndex) => itemIndex !== index))
    if (editingIndex === index) {
      setEditingIndex(null)
      setInputValue('')
    }
  }

  return (
    <div className="card">
      <h1 className="title">CRUD React</h1>
      <Form
        value={inputValue}
        onChange={setInputValue}
        onSubmit={handleSubmit}
        editing={editingIndex !== null}
      />
      <div className="counter">Total: {items.length}</div>
      <ul className="item-list">
        {items.map((item, index) => (
          <Item
            key={`${item}-${index}`}
            item={item}
            onEdit={() => handleEdit(index)}
            onDelete={() => handleDelete(index)}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
