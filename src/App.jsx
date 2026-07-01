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
    if (!value) return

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
