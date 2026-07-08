import './App.css'

function Item({ item, onEdit, onDelete, onToggleComplete }) {
  return (
    <li className={`item ${item.completed ? 'item-completed' : ''}`}>
      <label className="item-content">
        <input
          className="item-checkbox"
          type="checkbox"
          checked={item.completed}
          onChange={onToggleComplete}
        />
        <span className={`item-text ${item.completed ? 'completed' : ''}`}>{item.text}</span>
      </label>
      <div className="item-actions">
        <button className="btn btn-edit" type="button" onClick={onEdit}>
          Editar
        </button>
        <button className="btn btn-delete" type="button" onClick={onDelete}>
          Eliminar
        </button>
      </div>
    </li>
  )
}

export default Item
