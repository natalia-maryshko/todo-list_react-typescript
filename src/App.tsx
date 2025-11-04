import { useEffect, useState } from 'react';
import './App.scss';
import { Todo } from './types/Todo';
import { TodoList } from './components/TodoList';
import { Pagination } from './components/Pagination';
import { Loader } from './components/Loader';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [newTodo, setNewTodo] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 20;
  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const currentTodos = todos.slice(indexOfFirstTodo, indexOfLastTodo);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  useEffect(() => {
    setLoading(true);
    setError(false);

    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(async (response) => {
        if (!response.ok) {
          throw new Error('Server error')
        }

        const data: Todo[] = await response.json();
        setTodos(data);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, []);

  const addTodo = () => {
    if (!newTodo.trim()) {
      return;
    }

    setTodos(prevTodos => [
      { id: todos.length + 1, title: newTodo, completed: false, userId: 20 },
      ...prevTodos]);

    setNewTodo('');
  }

  const deleteTodo = (id: number) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }

  const editTodo = (id: number | null, text: string) => {
    if (!id) {
      return;
    }

    setTodos(prevTodos => prevTodos
      .map(todo => todo.id === id ? { ...todo, title: text } : todo));
  }

  const toggleTodo = (id: number) => {
    setTodos(prevTodos => prevTodos
      .map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  return (
    <div className="todo-list">
      <div className="container">
        <h1 className="todo-list__title">To Do List</h1>
        <div className="todo-list__new-todo">
          <input
            type="text"
            placeholder='Add new Todo...'
            value={newTodo}
            className="todo-list__input"
            onChange={(ev) => setNewTodo(ev.target.value)}
          />
          <button
            className="todo-list__button"
            onClick={addTodo}
          >
            Add
          </button>
        </div>

        {loading
          ? (<Loader />)
          : (<TodoList
            todos={currentTodos}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
            toggleTodo={toggleTodo}
          />)
        }

        {error && (<p>Server error. Please try again.</p>)}

        <Pagination
          total={todos.length}
          perPage={todosPerPage}
          currentPage={currentPage}
          handlePageChange={handlePageChange}
        />
      </div>
    </div>
  );
}

export default App;
