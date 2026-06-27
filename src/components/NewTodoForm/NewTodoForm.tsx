import { FormEvent, useState } from 'react';
import { Todo } from '../../types/Todo';
import { StateSetter } from '../../types/StateSetter';

interface Props {
  setTodos: StateSetter<Todo[]>;
  setError: (msg: string) => void;
  setDisappearingError: (msg: string, timeout?: number) => void;
}

export const NewTodoForm: React.FC<Props> = ({
  setTodos,
  setError,
  setDisappearingError,
}) => {
  const [title, setTitle] = useState('');

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError('');
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setDisappearingError('Title should not be empty');

      return;
    }

    const newTodoData = {
      id: +new Date(),
      title: trimmedTitle,
      completed: false,
    };

    setTodos(currentTodos => [...currentTodos, newTodoData]);
    setTitle('');
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <input
        data-cy="NewTodoField"
        name="title"
        type="text"
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
    </form>
  );
};
