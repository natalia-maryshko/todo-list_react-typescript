import classNames from 'classnames';
import { Todo } from "../../types/Todo";
import './TodoList.scss';
import { useState } from 'react';

type Props = {
  todos: Todo[],
  deleteTodo: (id: number) => void,
  editTodo: (id: number | null, text: string) => void,
  toggleTodo: (id: number) => void,
};

export const TodoList: React.FC<Props> = ({ todos, deleteTodo, editTodo, toggleTodo }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const handleSave = () => {
    if (!editTitle.trim()) {
      setEditTitle('');
      setEditingId(null);
      return;
    }

    editTodo(editingId, editTitle);
    setEditTitle('');
    setEditingId(null);
  }

  return (
    <div className="todo">
      <table className="todo__table">
        <thead className='todo__thead'>
          <tr className="todo__table-tr">
            <th className="todo__table-row">#id</th>
            <th className="todo__table-row">Completed</th>
            <th className="todo__table-row">Title</th>
            <th className="todo__table-row">Edit</th>
            <th className="todo__table-row">Delete</th>
          </tr>
        </thead>

        <tbody>
          {todos.map(todo => (
            <tr
              className="todo__item"
              key={todo.id}
            >
              <td className="todo__table-row">{todo.id}</td>
              <td className="todo__table-row">
                <button
                  className="todo__button"
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.completed ? (
                    <i className="todo__icon-done" />
                  ) : (
                    <i className="todo__icon-done--not" />
                  )}
                </button>
              </td>
              <td className="todo__table-row">
                {editingId === todo.id ? (
                  <input
                    type="text"
                    onChange={ev => setEditTitle(ev.target.value)}
                    className="todo__input"
                  />
                ) : (
                  <p
                    className={classNames({
                      'todo__not-completed': !todo.completed,
                      'todo__completed': todo.completed,
                    })}
                  >
                    {todo.title}
                  </p>
                )}
              </td>
              <td className="todo__table-row">
                {editingId === todo.id ? (
                  <button
                    onClick={handleSave}
                    className="todo__button-save"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    className="todo__button"
                    type="button"
                    onClick={() => setEditingId(todo.id)}
                  >
                    <i className="todo__icon-edit" />
                  </button>
                )}
              </td>
              <td className="todo__table-row">
                <button
                  className="todo__button"
                  onClick={() => deleteTodo(todo.id)}
                >
                  <i className="todo__icon-close" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
