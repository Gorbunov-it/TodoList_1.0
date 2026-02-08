// import todos from "./todos";
import "@fortawesome/fontawesome-free/css/all.min.css";
import initialTodos from "./todos.js";
import TodoList from "./TodoList.js";
import { useState } from "react";
import TodoAdd from "./TodoAdd.js";

export default function App() {
  const [todos, setTodos] = useState(initialTodos);

  const setDone = (key) => {
    const newTodos = [...todos];
    // const deed = todos.find((current) => current.key === key);
    const deed = newTodos.find((current) => current.key === key);
    // deed ? (deed.done = true) : (deed.done = false);
    if (deed) {
      deed.done = true;
    }
    setTodos(newTodos);
  };

  const del = (key) => {
    const newTodos = todos.filter((current) => current.key !== key);
    setTodos(newTodos);
  };

  const add = (deed) => {
    setTodos([...todos, deed]);
  };

  return (
    <div className="container">
      <nav className="navbar is-light">
        <div className="navbar-brand">
          <span className="navbar-item is-uppercase px-3">todos</span>
        </div>
      </nav>
      <main className="content px-6 py-6">
        {/* <h1>Todos</h1> */}
        <TodoList list={todos} setDone={setDone} del={del} />
        <TodoAdd add={add} />
      </main>
    </div>
  );
}
