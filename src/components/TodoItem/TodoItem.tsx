/* eslint-disable jsx-a11y/label-has-associated-control */
import classNames from 'classnames';
import { Todo } from '../../types/Todo';
import { StateSetter } from '../../types/StateSetter';
import { FormEvent, useState } from 'react';

interface Props {
  todo: Todo;
  setTodos: StateSetter<Todo[]>;
}

export const TodoItem: React.FC<Props> = ({ todo, setTodos }) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const handleTogleCompleted = (todoId: number) => {
    setTodos((currentTodos: Todo[]) =>
      currentTodos.map(t =>
        t.id !== todoId ? t : { ...t, completed: !t.completed },
      ),
    );
  };

  const handleTitleChange = (newTitle: string) => {
    setTodos(currentTodos => {
      return currentTodos.map(t =>
        t.id !== todo.id ? t : { ...t, title: newTitle },
      );
    });
  };

  const handleDelete = () => {
    setTodos((currentTodos: Todo[]) =>
      currentTodos.filter(t => t.id !== todo.id),
    );
  };

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      handleDelete();

      return;
    }

    handleTitleChange(trimmedTitle);
    setTitle(trimmedTitle);
    setEditing(false);
  };

  const handleFormReset = (event: React.KeyboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    if (event.key === 'Escape') {
      setTitle(todo.title);
      setEditing(false);
    }
  };

  return (
    <div
      data-cy="Todo"
      className={classNames('todo', { completed: !!todo.completed })}
    >
      <label className="todo__status-label">
        <input
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={!!todo.completed}
          onChange={() => handleTogleCompleted(todo.id)}
          readOnly
        />
      </label>

      {editing ? (
        <form onSubmit={handleFormSubmit}>
          <input
            data-cy="TodoTitleField"
            type="text"
            className="todo__title-field"
            placeholder="Empty todo will be deleted"
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyUp={e => handleFormReset(e)}
            onBlur={handleFormSubmit}
          />
        </form>
      ) : (
        <>
          <span
            data-cy="TodoTitle"
            className="todo__title"
            onDoubleClick={() => setEditing(true)}
          >
            {todo.title}
          </span>
          <button
            type="button"
            className="todo__remove"
            data-cy="TodoDelete"
            onClick={handleDelete}
          >
            ×
          </button>
        </>
      )}
    </div>
  );
};
