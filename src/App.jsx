import { useEffect, useState } from 'react'
import './App.css'
import Form from './Form'
import Item from './Item'

const STORAGE_KEY = 'mi-crud-items'

const createItem = (text) => ({
  id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
  text,
  completed: false,
})

const loadItems = () => {
  if (typeof window === 'undefined') {
    return [createItem('Elemento de ejemplo')]
  }

  try {
    const savedItems = window.localStorage.getItem(STORAGE_KEY)
    if (!savedItems) {
      return [createItem('Elemento de ejemplo')]
    }

    const parsedItems = JSON.parse(savedItems)
    if (!Array.isArray(parsedItems)) return []

    return parsedItems.map((item) => {
      if (typeof item === 'string') {
        return createItem(item)
      }

      return {
        id: item.id ?? createItem(item.text ?? '').id,
        text: item.text ?? '',
        completed: Boolean(item.completed),
      }
    })
  } catch {
    return [createItem('Elemento de ejemplo')]
  }
}

function App() {
  const [items, setItems] = useState(loadItems)
  const [inputValue, setInputValue] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const handleSubmit = (event) => {
    event.preventDefault()

    const value = inputValue.trim()
    if (!value) {
      alert('Por favor ingresa un elemento válido.')
      return
    }

    if (editingId !== null) {
      setItems((currentItems) =>
        currentItems.map((item) => (item.id === editingId ? { ...item, text: value } : item)),
      )
      setEditingId(null)
    } else {
      setItems((currentItems) => [...currentItems, createItem(value)])
    }

    setInputValue('')
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setInputValue(item.text)
  }

  const handleDelete = (id) => {
    const shouldDelete = window.confirm('¿Estás seguro de eliminar este elemento?')

    if (!shouldDelete) return

    setItems((currentItems) => currentItems.filter((item) => item.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setInputValue('')
    }
  }

  const handleToggleComplete = (id) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    )
  }

  const handleClearAll = () => {
    const shouldClear = window.confirm('¿Deseas borrar todos los elementos?')
    if (!shouldClear) return

    setItems([])
    setEditingId(null)
    setInputValue('')
    window.localStorage.removeItem(STORAGE_KEY)
  }

  const filteredItems = items.filter((item) =>
    item.text.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="card">
      <h1 className="title">CRUD React</h1>
      <Form
        value={inputValue}
        onChange={setInputValue}
        onSubmit={handleSubmit}
        editing={editingId !== null}
      />
      <div className="toolbar">
        <input
          className="form-input search-input"
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Buscar elementos"
        />
        <button className="btn btn-clear" type="button" onClick={handleClearAll}>
          Borrar todo
        </button>
      </div>
      <div className="counter">Total: {items.length}</div>
      <ul className="item-list">
        {filteredItems.map((item) => (
          <Item
            key={item.id}
            item={item}
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item.id)}
            onToggleComplete={() => handleToggleComplete(item.id)}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
