import './App.css'

function Item({ item, onEdit, onDelete }) {
  return (
    <li className="item">
      <span>{item}</span>
      <div>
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
