/* eslint-disable jsx-a11y/label-has-associated-control */
import classNames from 'classnames';
import { Todo } from '../../types/Todo';
import { StateSetter } from '../../types/StateSetter';

interface Props {
  todo: Todo;
  setTodos: StateSetter<Todo[]>;
}

export const TodoItem: React.FC<Props> = ({ todo, setTodos }) => {
  const editing = false;

  const handleTogleCompleted = (todoId: number) => {
    setTodos((currentTodos: Todo[]) =>
      currentTodos.map(t =>
        t.id !== todoId ? t : { ...t, completed: !t.completed },
      ),
    );
  };

  const handleDelete = () => {
    setTodos((currentTodos: Todo[]) =>
      currentTodos.filter(t => t.id !== todo.id),
    );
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
        <form>
          <input
            data-cy="TodoTitleField"
            type="text"
            className="todo__title-field"
            placeholder="Empty todo will be deleted"
            value="Todo is being edited now"
          />
        </form>
      ) : (
        <>
          <span data-cy="TodoTitle" className="todo__title">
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
