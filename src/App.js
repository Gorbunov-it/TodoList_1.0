import todos from "./todos";
import TodoList from "./TodoList.js";

export default function App() {
  return (
    <div className="container">
      <nav className="navbar is-light">
        <div className="navbar-brand">
          <span className="navbar-item is-uppercase px-3">todos</span>
        </div>
      </nav>
      <main className="content px-6 py-6">
        <h1>Todos</h1>
        <TodoList list={todos} />
      </main>
    </div>
  );
}
