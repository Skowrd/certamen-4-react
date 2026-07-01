import './App.css'

function Form({ value, onChange, onSubmit, editing }) {
  return (
    <form className="form-container" onSubmit={onSubmit}>
      <input
        className="form-input"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={editing ? 'Edita el elemento' : 'Escribe un elemento'}
      />
      <button className="btn" type="submit">
        {editing ? 'Guardar' : 'Agregar'}
      </button>
    </form>
  )
}

export default Form
