import "./TodoItem.css";

export default function TodoItem({ todo, toggleComplete, deleteTodo }) {
  return (
    <li className={`todo-card ${todo.completed ? "completed" : ""}`}>
      <div className="left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />

        <span onClick={() => toggleComplete(todo.id)}>
          {todo.text}
        </span>
      </div>

      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        ✕
      </button>
    </li>
  );
}